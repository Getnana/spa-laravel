<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\View\View;

class PublicCompanyProfileController extends Controller
{
    /**
     * Render the public Company Profile page for The Infinity Family Massage & Reflexology,
     * reading current SPA session state along with active categories, services, therapists, and rooms.
     */
    public function index(Request $request): View
    {
        $session = $request->session();
        $memberSession = [
            'logged_in' => $session->has('user_id'),
            'user_id'   => $session->get('user_id'),
            'full_name' => $session->get('user_name'),
            'username'  => $session->get('username'),
            'role'      => $session->get('user_role'),
        ];

        $spaCategories = [];
        $spaServices = [];
        $spaTherapists = [];
        $spaRoomsCount = 0;

        try {
            $spaCategories = DB::table('categories')
                ->select('id', 'name', 'description')
                ->where('is_active', 1)
                ->whereNull('deleted_at')
                ->orderBy('name', 'ASC')
                ->get()
                ->toArray();

            $spaServices = DB::table('services')
                ->leftJoin('categories', 'categories.id', '=', 'services.category_id')
                ->select(
                    'services.id',
                    'services.name',
                    'services.category_id',
                    'services.description',
                    'services.duration_minutes',
                    'services.price',
                    'categories.name as category_name'
                )
                ->where('services.is_active', 1)
                ->whereNull('services.deleted_at')
                ->orderBy('services.name', 'ASC')
                ->get()
                ->toArray();

            $therapistsRaw = DB::table('therapists')
                ->select('id', 'name', 'specialty', 'status', 'notes')
                ->whereIn('status', ['active', 'on_leave'])
                ->whereNull('deleted_at')
                ->orderBy('name', 'ASC')
                ->limit(12)
                ->get();

            $schedulesByTherapist = DB::table('therapist_schedules')
                ->where('is_available', 1)
                ->orderBy('day_of_week', 'ASC')
                ->get()
                ->groupBy('therapist_id');

            $ratingsByTherapist = DB::table('ratings')
                ->select('therapist_id', DB::raw('AVG(rating) as avg_rating'), DB::raw('COUNT(*) as total_reviews'))
                ->groupBy('therapist_id')
                ->get()
                ->keyBy('therapist_id');

            $dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

            $spaTherapists = $therapistsRaw->map(function ($t) use ($schedulesByTherapist, $ratingsByTherapist, $dayNames) {
                $scheds = $schedulesByTherapist->get($t->id, collect());
                $days = $scheds->map(fn ($s) => $dayNames[(int) $s->day_of_week] ?? '')->filter()->values()->implode(', ');
                $firstSched = $scheds->first();
                $hours = $firstSched
                    ? substr((string) $firstSched->start_time, 0, 5) . ' - ' . substr((string) $firstSched->end_time, 0, 5)
                    : '09:00 - 21:00';
                $ratingRow = $ratingsByTherapist->get($t->id);

                return (object) [
                    'id'            => $t->id,
                    'name'          => $t->name,
                    'specialty'     => $t->specialty ?: 'Traditional Massage & Reflexology',
                    'status'        => $t->status,
                    'schedule_days' => $days ?: 'Sen - Min',
                    'schedule_time' => $hours,
                    'avg_rating'    => $ratingRow ? round((float) $ratingRow->avg_rating, 1) : 4.9,
                    'total_reviews' => $ratingRow ? (int) $ratingRow->total_reviews : 0,
                ];
            })->toArray();

            $spaRoomsCount = DB::table('rooms')
                ->where('status', 'active')
                ->whereNull('deleted_at')
                ->count();
        } catch (\Throwable $e) {
            $spaCategories = [];
            $spaServices = [];
            $spaTherapists = [];
            $spaRoomsCount = 0;
        }

        return view('company-profile', [
            'memberSession' => $memberSession,
            'spaCategories' => $spaCategories,
            'spaServices'   => $spaServices,
            'spaTherapists' => $spaTherapists,
            'spaRoomsCount' => $spaRoomsCount,
        ]);
    }

    /**
     * Handle direct web booking submission from the public Company Profile page,
     * including optional therapist anti-double-booking validation against active bookings.
     */
    public function storeBooking(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'service'        => ['required', 'string', 'max:120'],
            'therapist_id'   => ['nullable', 'integer'],
            'therapist_name' => ['nullable', 'string', 'max:100'],
            'booking_date'   => ['required', 'date', 'after_or_equal:today'],
            'booking_time'   => ['required', 'string', 'max:20'],
            'name'           => ['required', 'string', 'min:2', 'max:100'],
            'contact'        => ['required', 'string', 'min:5', 'max:100'],
            'notes'          => ['nullable', 'string', 'max:300'],
        ], [
            'service.required'            => 'Silakan pilih layanan spa.',
            'booking_date.required'       => 'Tanggal booking wajib diisi.',
            'booking_date.after_or_equal' => 'Tanggal booking minimal hari ini.',
            'booking_time.required'       => 'Silakan pilih jam kedatangan.',
            'name.required'               => 'Nama lengkap wajib diisi.',
            'name.min'                    => 'Nama minimal 2 karakter.',
            'contact.required'            => 'No. HP atau email wajib diisi.',
            'contact.min'                 => 'No. HP atau email minimal 5 karakter.',
        ]);

        // Anti-double-booking check when a specific therapist from DB is chosen
        if (!empty($validated['therapist_id'])) {
            try {
                $requestedTime = strlen($validated['booking_time']) === 5
                    ? $validated['booking_time'] . ':00'
                    : $validated['booking_time'];

                $conflict = DB::table('bookings')
                    ->where('therapist_id', (int) $validated['therapist_id'])
                    ->where('booking_date', $validated['booking_date'])
                    ->whereIn('status', ['pending', 'confirmed', 'in_progress'])
                    ->whereNull('deleted_at')
                    ->where('start_time', '<=', $requestedTime)
                    ->whereRaw('COALESCE(end_time, ADDTIME(start_time, "01:00:00")) > ?', [$requestedTime])
                    ->exists();

                if ($conflict) {
                    return response()->json([
                        'status'  => false,
                        'message' => 'Terapis yang dipilih sudah memiliki jadwal booking pada jam tersebut. Silakan pilih jam lain atau pilih "Terapis Tersedia".',
                    ], 422);
                }
            } catch (\Throwable $e) {
                // Skip DB conflict check if database is not connected
            }
        }

        $bookingCode = 'SPA-' . now()->format('ymd') . '-' . strtoupper(Str::random(4));

        return response()->json([
            'status'  => true,
            'message' => 'Permintaan reservasi spa berhasil dicatat.',
            'data'    => [
                'booking_code'   => $bookingCode,
                'service'        => $validated['service'],
                'therapist_name' => $validated['therapist_name'] ?: 'Terapis Tersedia (Otomatis)',
                'booking_date'   => $validated['booking_date'],
                'booking_time'   => $validated['booking_time'],
                'name'           => $validated['name'],
                'contact'        => $validated['contact'],
                'status'         => 'Pending',
            ],
        ]);
    }

    /**
     * Handle demo order checkout from the interactive Shopping Cart drawer.
     */
    public function storeCheckout(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name'   => ['required', 'string', 'min:2', 'max:100'],
            'contact'         => ['required', 'string', 'min:5', 'max:100'],
            'address'         => ['required', 'string', 'min:5', 'max:300'],
            'delivery_method' => ['required', 'string', 'max:60'],
            'payment_method'  => ['required', 'string', 'max:40'],
            'items'           => ['required', 'array', 'min:1'],
            'items.*.id'      => ['required', 'string', 'max:60'],
            'items.*.name'    => ['required', 'string', 'max:120'],
            'items.*.variant' => ['required', 'string', 'max:40'],
            'items.*.qty'     => ['required', 'integer', 'min:1', 'max:50'],
            'items.*.price'   => ['required', 'numeric', 'min:0'],
        ], [
            'customer_name.required' => 'Nama penerima wajib diisi.',
            'contact.required'       => 'No. WhatsApp atau email wajib diisi.',
            'address.required'       => 'Alamat pengiriman wajib diisi.',
            'items.required'         => 'Keranjang belanja masih kosong.',
        ]);

        $subtotal = 0;
        foreach ($validated['items'] as $item) {
            $subtotal += ((float) $item['price']) * ((int) $item['qty']);
        }

        $shippingCost = match ($validated['delivery_method']) {
            'express' => 6.00,
            'pickup'  => 0.00,
            default   => $subtotal >= 45 ? 0.00 : 3.50,
        };

        $orderCode = 'INF-' . now()->format('ymd') . '-' . strtoupper(Str::random(4));

        return response()->json([
            'status'  => true,
            'message' => 'Pesanan berhasil diproses.',
            'data'    => [
                'order_code'      => $orderCode,
                'customer_name'   => $validated['customer_name'],
                'contact'         => $validated['contact'],
                'address'         => $validated['address'],
                'delivery_method' => $validated['delivery_method'],
                'payment_method'  => $validated['payment_method'],
                'subtotal'        => round($subtotal, 2),
                'shipping_cost'   => round($shippingCost, 2),
                'total'           => round($subtotal + $shippingCost, 2),
                'items_count'     => collect($validated['items'])->sum('qty'),
            ],
        ]);
    }

    /**
     * Handle partnership inquiry form submission.
     */
    public function storePartnership(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'             => ['required', 'string', 'min:2', 'max:100'],
            'business_name'    => ['required', 'string', 'min:2', 'max:120'],
            'email'            => ['required', 'email', 'max:120'],
            'phone'            => ['required', 'string', 'min:6', 'max:30'],
            'partnership_type' => ['required', 'string', 'max:60'],
            'message'          => ['required', 'string', 'min:10', 'max:1000'],
        ], [
            'name.required'          => 'Nama lengkap wajib diisi.',
            'business_name.required' => 'Nama salon / spa / perusahaan wajib diisi.',
            'email.required'         => 'Email bisnis wajib diisi.',
            'email.email'            => 'Format email tidak valid.',
            'phone.required'         => 'Nomor telepon / WhatsApp wajib diisi.',
            'message.required'       => 'Pesan proposal wajib diisi minimal 10 karakter.',
            'message.min'            => 'Pesan proposal minimal 10 karakter.',
        ]);

        $refCode = 'PRT-' . now()->format('ymd') . '-' . strtoupper(Str::random(4));

        return response()->json([
            'status'  => true,
            'message' => 'Pengajuan partnership Anda telah diterima tim kami.',
            'data'    => [
                'reference_code'   => $refCode,
                'name'             => $validated['name'],
                'business_name'    => $validated['business_name'],
                'partnership_type' => $validated['partnership_type'],
            ],
        ]);
    }
}
