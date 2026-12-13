pages['inquiries/list'] = {
    state: {
        page: 1,
        inquiries: [],
        newCount: 0,
        filters: {
            status: '',
            search: ''
        }
    },

    escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    formatWhatsappUrl(phone) {
        const digits = String(phone || '').replace(/\D/g, '');
        if (!digits) return null;
        const normalized = digits.startsWith('0') ? '62' + digits.slice(1) : digits;
        return `https://wa.me/${normalized}`;
    },

    render() {
        header.setTitle('Pesan Masuk');
        const container = document.getElementById('page-content');

        container.innerHTML = `
            <div class="space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                        <h1 class="text-xl md:text-2xl font-bold text-gray-800">Pesan Masuk &amp; Paket Grup</h1>
                        <p class="text-xs md:text-sm text-gray-500 mt-0.5">Pertanyaan, reservasi keluarga besar, dan permintaan kemitraan dari halaman depan</p>
                    </div>
                    <div id="inquiries-new-badge" class="hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
                        <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span id="inquiries-new-count-text">0 pesan baru</span>
                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                    <div class="flex flex-wrap gap-3 items-end">
                        <div class="flex-1 min-w-[160px]">
                            <label class="block text-xs font-medium text-gray-500 mb-1">Status</label>
                            <select id="inquiry-filter-status"
                                class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                <option value="">Semua Status</option>
                                <option value="new" ${this.state.filters.status === 'new' ? 'selected' : ''}>Baru</option>
                                <option value="contacted" ${this.state.filters.status === 'contacted' ? 'selected' : ''}>Sudah Dihubungi</option>
                                <option value="resolved" ${this.state.filters.status === 'resolved' ? 'selected' : ''}>Selesai</option>
                            </select>
                        </div>
                        <div class="flex-[2] min-w-[220px]">
                            <label class="block text-xs font-medium text-gray-500 mb-1">Cari</label>
                            <input type="text" id="inquiry-filter-search" value="${this.escapeHtml(this.state.filters.search)}"
                                placeholder="Cari kode PRT-..., nama, instansi, WA, email..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                    <div id="inquiries-table-container"></div>
                </div>
            </div>
        `;

        this.bindEvents();
        form.initTomSelect('#inquiry-filter-status');
        this.loadInquiries();
    },

    bindEvents() {
        const self = this;

        document.getElementById('inquiry-filter-status').addEventListener('change', function () {
            self.state.filters.status = this.value;
            self.state.page = 1;
            self.loadInquiries();
        });

        let searchTimer;
        document.getElementById('inquiry-filter-search').addEventListener('input', function () {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => {
                self.state.filters.search = this.value.trim();
                self.state.page = 1;
                self.loadInquiries();
            }, 400);
        });
    },

    async loadInquiries() {
        const container = document.getElementById('inquiries-table-container');
        if (!container) return;
        container.innerHTML = skeleton.table(6, 6);

        try {
            const qs = new URLSearchParams({ page: this.state.page });
            if (this.state.filters.status) qs.set('status', this.state.filters.status);
            if (this.state.filters.search) qs.set('search', this.state.filters.search);

            const res = await api.get('/inquiries?' + qs.toString());
            this.state.inquiries = res.data || [];
            this.state.newCount = res.meta?.new_count ?? 0;

            const badge = document.getElementById('inquiries-new-badge');
            const badgeText = document.getElementById('inquiries-new-count-text');
            if (badge && badgeText) {
                if (this.state.newCount > 0) {
                    badgeText.textContent = `${this.state.newCount} pesan baru menunggu tindak lanjut`;
                    badge.classList.remove('hidden');
                } else {
                    badge.classList.add('hidden');
                }
            }

            const statusMap = {
                new: { label: 'Baru', cls: 'bg-amber-100 text-amber-800' },
                contacted: { label: 'Sudah Dihubungi', cls: 'bg-blue-100 text-blue-800' },
                resolved: { label: 'Selesai', cls: 'bg-emerald-100 text-emerald-800' },
            };

            const formatDate = (str) => {
                if (!str) return '-';
                return new Date(str).toLocaleString('id-ID', {
                    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                });
            };

            const columns = [
                {
                    label: 'Kode',
                    render: (row) => `<span class="font-mono text-xs font-semibold text-primary-700">${this.escapeHtml(row.reference_code)}</span>`
                },
                {
                    label: 'Pengirim',
                    render: (row) => `
                        <div>
                            <p class="font-medium text-gray-800">${this.escapeHtml(row.name)}</p>
                            ${row.business_name ? `<p class="text-xs text-gray-500">${this.escapeHtml(row.business_name)}</p>` : ''}
                        </div>
                    `
                },
                {
                    label: 'Kontak',
                    render: (row) => `
                        <div class="text-xs space-y-0.5">
                            <p class="text-gray-700 font-medium">${this.escapeHtml(row.phone)}</p>
                            <p class="text-gray-500">${this.escapeHtml(row.email)}</p>
                        </div>
                    `
                },
                {
                    label: 'Keperluan',
                    render: (row) => `<span class="text-xs font-medium text-gray-700">${this.escapeHtml(row.inquiry_type)}</span>`
                },
                {
                    label: 'Status',
                    render: (row) => {
                        const s = statusMap[row.status] || { label: row.status, cls: 'bg-gray-100 text-gray-700' };
                        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.cls}">${s.label}</span>`;
                    }
                },
                {
                    label: 'Masuk',
                    render: (row) => `<span class="text-xs text-gray-500">${formatDate(row.created_at)}</span>`
                }
            ];

            const actions = (row) => `
                <button onclick="pages['inquiries/list'].openDetail(${row.id})"
                    class="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-50 hover:bg-primary-100 text-primary-700 text-xs font-medium rounded-lg transition">
                    Detail
                </button>
                <button onclick="pages['inquiries/list'].remove(${row.id}, '${this.escapeHtml(row.reference_code)}')"
                    class="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition">
                    Hapus
                </button>
            `;

            const p = res.pagination;
            const paginationConfig = p ? {
                current_page: p.current_page,
                total_pages: p.total_pages || Math.ceil((p.total || 0) / (p.per_page || 20)),
                total: p.total || 0,
                onPrev: `pages['inquiries/list'].goToPage(${p.current_page - 1})`,
                onNext: `pages['inquiries/list'].goToPage(${p.current_page + 1})`,
            } : null;

            container.innerHTML = table.render({
                columns,
                data: this.state.inquiries,
                actions,
                pagination: paginationConfig,
                emptyText: 'Belum ada pesan masuk dari halaman depan.'
            });
        } catch (err) {
            container.innerHTML = `<p class="text-center text-red-500 py-8 text-sm">${this.escapeHtml(err.message || 'Gagal memuat pesan masuk')}</p>`;
        }
    },

    openDetail(id) {
        const row = this.state.inquiries.find(item => Number(item.id) === Number(id));
        if (!row) return;

        const waUrl = this.formatWhatsappUrl(row.phone);
        const bodyHtml = `
            <div class="space-y-4 text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                    <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-primary-50 text-primary-700">${this.escapeHtml(row.reference_code)}</span>
                    <span class="text-xs text-gray-500">${this.escapeHtml(row.inquiry_type)}</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 rounded-xl p-3.5 text-xs">
                    <div>
                        <p class="text-gray-400">Pengirim</p>
                        <p class="font-semibold text-gray-800 mt-0.5">${this.escapeHtml(row.name)}</p>
                        ${row.business_name ? `<p class="text-gray-500">${this.escapeHtml(row.business_name)}</p>` : ''}
                    </div>
                    <div>
                        <p class="text-gray-400">Kontak</p>
                        <p class="font-semibold text-gray-800 mt-0.5">${this.escapeHtml(row.phone)}</p>
                        <p class="text-gray-600">${this.escapeHtml(row.email)}</p>
                    </div>
                </div>

                <div>
                    <p class="text-xs font-semibold text-gray-500 mb-1">Isi Pesan</p>
                    <div class="bg-gray-50 border border-gray-100 rounded-xl p-3.5 text-gray-700 whitespace-pre-line text-sm">${this.escapeHtml(row.message)}</div>
                </div>

                <div class="flex flex-wrap gap-2">
                    ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition">
                        Balas via WhatsApp
                    </a>` : ''}
                    <a href="mailto:${encodeURIComponent(row.email)}?subject=${encodeURIComponent('Tindak Lanjut ' + row.reference_code + ' - The Infinity Spa')}"
                        class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">
                        Balas via Email
                    </a>
                    <button type="button" onclick="modal.close(); window.location.hash='#/bookings/new';"
                        class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-50 hover:bg-primary-100 text-primary-700 text-xs font-semibold transition">
                        + Buat Booking
                    </button>
                </div>

                <form id="inquiry-update-form" class="space-y-3 pt-2 border-t border-gray-100">
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Status Tindak Lanjut</label>
                        <select id="inquiry-edit-status" class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-primary-500">
                            <option value="new" ${row.status === 'new' ? 'selected' : ''}>Baru</option>
                            <option value="contacted" ${row.status === 'contacted' ? 'selected' : ''}>Sudah Dihubungi</option>
                            <option value="resolved" ${row.status === 'resolved' ? 'selected' : ''}>Selesai</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Catatan Tim (Internal)</label>
                        <textarea id="inquiry-edit-notes" rows="3" placeholder="Catat hasil follow-up dengan tamu/grup..."
                            class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-primary-500">${this.escapeHtml(row.admin_notes || '')}</textarea>
                    </div>
                    ${row.handled_by_name ? `<p class="text-[11px] text-gray-400">Terakhir ditangani oleh ${this.escapeHtml(row.handled_by_name)}</p>` : ''}
                    <div class="flex justify-end gap-2 pt-1">
                        <button type="button" onclick="modal.close()" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">Tutup</button>
                        <button type="submit" id="inquiry-save-btn" class="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition">Simpan Status</button>
                    </div>
                </form>
            </div>
        `;

        modal.open(`Detail Pesan ${row.reference_code}`, bodyHtml);

        document.getElementById('inquiry-update-form')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('inquiry-save-btn');
            const status = document.getElementById('inquiry-edit-status').value;
            const admin_notes = document.getElementById('inquiry-edit-notes').value;

            btn.disabled = true;
            btn.textContent = 'Menyimpan...';
            try {
                await api.put(`/inquiries/${row.id}`, { status, admin_notes });
                toast.success('Status pesan masuk diperbarui');
                modal.close();
                this.loadInquiries();
            } catch (err) {
                toast.error(err.message || 'Gagal memperbarui status');
                btn.disabled = false;
                btn.textContent = 'Simpan Status';
            }
        });
    },

    remove(id, code) {
        confirmDialog.show(
            'Hapus Pesan Masuk',
            `Yakin ingin menghapus pesan ${code}?`,
            async () => {
                try {
                    await api.delete(`/inquiries/${id}`);
                    toast.success('Pesan masuk dihapus');
                    this.loadInquiries();
                } catch (err) {
                    toast.error(err.message || 'Gagal menghapus pesan');
                }
            }
        );
    },

    goToPage(page) {
        this.state.page = page;
        this.loadInquiries();
    }
};
