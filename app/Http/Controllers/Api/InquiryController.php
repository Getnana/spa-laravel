<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

class InquiryController extends Controller
{
    /**
     * Decode an audit_logs row into the standard inquiry response shape.
     */
    private function mapLogRow(object $row, array $userNames = []): array
    {
        $payload = json_decode((string) $row->new_values, true);
        if (!is_array($payload)) {
            $payload = [];
        }

        $handledBy = isset($payload['handled_by']) && $payload['handled_by'] !== null
            ? (int) $payload['handled_by']
            : null;

        return [
            'id'              => (int) $row->id,
            'reference_code'  => $payload['reference_code'] ?? ('PRT-' . $row->id),
            'name'            => $payload['name'] ?? ($row->user_name ?? '-'),
            'business_name'   => $payload['business_name'] ?? null,
            'email'           => $payload['email'] ?? '',
            'phone'           => $payload['phone'] ?? '',
            'inquiry_type'    => $payload['inquiry_type'] ?? '-',
            'message'         => $payload['message'] ?? '',
            'status'          => $payload['status'] ?? 'new',
            'admin_notes'     => $payload['admin_notes'] ?? null,
            'handled_by'      => $handledBy,
            'handled_by_name' => $handledBy ? ($userNames[$handledBy] ?? null) : null,
            'handled_at'      => $payload['handled_at'] ?? null,
            'created_at'      => $payload['created_at'] ?? $row->created_at,
            'updated_at'      => $payload['updated_at'] ?? $row->created_at,
        ];
    }

    /**
     * Find a single active inquiry stored in audit_logs.
     */
    private function findInquiryLog($id): ?object
    {
        if (!$id || !is_numeric($id)) {
            return null;
        }

        return DB::table('audit_logs')
            ->where('id', (int) $id)
            ->where('table_name', 'inquiries')
            ->where('action', 'inquiry_create')
            ->first();
    }

    /**
     * List incoming public inquiries / group requests with filter and pagination.
     */
    public function index()
    {
        $rows = DB::table('audit_logs')
            ->where('table_name', 'inquiries')
            ->where('action', 'inquiry_create')
            ->orderBy('created_at', 'DESC')
            ->orderBy('id', 'DESC')
            ->get();

        $userIds = [];
        $mappedAll = [];
        foreach ($rows as $row) {
            $payload = json_decode((string) $row->new_values, true);
            if (is_array($payload) && !empty($payload['handled_by'])) {
                $userIds[(int) $payload['handled_by']] = true;
            }
            $mappedAll[] = $row;
        }

        $userNames = [];
        if (!empty($userIds)) {
            $userNames = DB::table('users')
                ->whereIn('id', array_keys($userIds))
                ->pluck('full_name', 'id')
                ->toArray();
        }

        $allItems = array_map(fn ($row) => $this->mapLogRow($row, $userNames), $mappedAll);
        $newCount = count(array_filter($allItems, fn ($item) => $item['status'] === 'new'));

        $status = request()->query('status');
        $search = strtolower(trim((string) request()->query('search', '')));

        $filtered = array_values(array_filter($allItems, function ($item) use ($status, $search) {
            if ($status && in_array($status, ['new', 'contacted', 'resolved'], true) && $item['status'] !== $status) {
                return false;
            }
            if ($search !== '') {
                $haystack = strtolower(implode(' ', [
                    $item['reference_code'] ?? '',
                    $item['name'] ?? '',
                    $item['business_name'] ?? '',
                    $item['email'] ?? '',
                    $item['phone'] ?? '',
                    $item['inquiry_type'] ?? '',
                ]));
                return str_contains($haystack, $search);
            }
            return true;
        }));

        $statusOrder = ['new' => 0, 'contacted' => 1, 'resolved' => 2];
        usort($filtered, function ($a, $b) use ($statusOrder) {
            $sa = $statusOrder[$a['status']] ?? 9;
            $sb = $statusOrder[$b['status']] ?? 9;
            if ($sa !== $sb) {
                return $sa <=> $sb;
            }
            return strcmp((string) $b['created_at'], (string) $a['created_at']);
        });

        $perPage = 20;
        $page = max(1, (int) (request()->query('page') ?? 1));
        $total = count($filtered);
        $totalPages = max(1, (int) ceil($total / $perPage));
        $paged = array_slice($filtered, ($page - 1) * $perPage, $perPage);

        return response()->json([
            'status'  => true,
            'message' => 'Daftar pesan masuk berhasil diambil.',
            'data'    => $paged,
            'meta'    => [
                'new_count' => $newCount,
            ],
            'pagination' => [
                'current_page' => $page,
                'total_pages'  => $totalPages,
                'per_page'     => $perPage,
                'total'        => $total,
            ],
        ]);
    }

    /**
     * Show single inquiry detail.
     */
    public function show($id = null)
    {
        $row = $this->findInquiryLog($id);
        if (!$row) {
            return response()->json([
                'status'  => false,
                'message' => 'Pesan masuk tidak ditemukan.',
            ])->setStatusCode(404);
        }

        $payload = json_decode((string) $row->new_values, true) ?: [];
        $userNames = [];
        if (!empty($payload['handled_by'])) {
            $userNames[(int) $payload['handled_by']] = DB::table('users')
                ->where('id', (int) $payload['handled_by'])
                ->value('full_name');
        }

        return response()->json([
            'status'  => true,
            'message' => 'Detail pesan masuk berhasil diambil.',
            'data'    => $this->mapLogRow($row, $userNames),
        ]);
    }

    /**
     * Update inquiry follow-up status and admin notes.
     */
    public function update($id = null)
    {
        $row = $this->findInquiryLog($id);
        if (!$row) {
            return response()->json([
                'status'  => false,
                'message' => 'Pesan masuk tidak ditemukan.',
            ])->setStatusCode(404);
        }

        $rules = [
            'status'      => 'required|in_list[new,contacted,resolved]',
            'admin_notes' => 'permit_empty|max_length[1000]',
        ];

        if (!$this->validate($rules)) {
            return response()->json([
                'status'  => false,
                'message' => 'Validasi gagal.',
                'errors'  => $this->validator->errors()->toArray(),
            ])->setStatusCode(422);
        }

        $input = $this->getJsonInput();
        $userId = session()->get('user_id');
        $now = date('Y-m-d H:i:s');

        $payload = json_decode((string) $row->new_values, true) ?: [];
        $oldPayload = $payload;

        $payload['status'] = $input['status'];
        $payload['admin_notes'] = isset($input['admin_notes']) ? trim((string) $input['admin_notes']) : null;
        $payload['handled_by'] = $userId ? (int) $userId : null;
        $payload['handled_at'] = $now;
        $payload['updated_at'] = $now;

        DB::table('audit_logs')
            ->where('id', (int) $row->id)
            ->update([
                'new_values' => json_encode($payload, JSON_UNESCAPED_UNICODE),
            ]);

        log_audit('update', 'inquiries', (int) $row->id, $oldPayload, [
            'status'      => $payload['status'],
            'admin_notes' => $payload['admin_notes'],
            'handled_by'  => $payload['handled_by'],
            'handled_at'  => $payload['handled_at'],
        ]);

        $updatedRow = $this->findInquiryLog($row->id);
        $userNames = [];
        if ($userId) {
            $userNames[(int) $userId] = DB::table('users')->where('id', (int) $userId)->value('full_name');
        }

        return response()->json([
            'status'  => true,
            'message' => 'Status pesan masuk berhasil diperbarui.',
            'data'    => $this->mapLogRow($updatedRow, $userNames),
        ]);
    }

    /**
     * Delete an inquiry from audit_logs.
     */
    public function delete($id = null)
    {
        $row = $this->findInquiryLog($id);
        if (!$row) {
            return response()->json([
                'status'  => false,
                'message' => 'Pesan masuk tidak ditemukan.',
            ])->setStatusCode(404);
        }

        $payload = json_decode((string) $row->new_values, true) ?: [];
        DB::table('audit_logs')->where('id', (int) $row->id)->delete();
        log_audit('delete', 'inquiries', (int) $row->id, $payload);

        return response()->json([
            'status'  => true,
            'message' => 'Pesan masuk berhasil dihapus.',
        ]);
    }
}
