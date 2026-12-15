import React, { useEffect, useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Pill,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileWarning
} from 'lucide-react';
import { publicApi } from '../lib/api';
import { formatDateTime, formatShortDate } from '../lib/seo';
import { PaginationInfo, PublicMedicine } from '../types/pharmacy';

interface MedicineDirectoryProps {
  limit?: number;
  compactHeader?: boolean;
}

export const MedicineDirectory: React.FC<MedicineDirectoryProps> = ({
  limit = 12,
  compactHeader = false
}) => {
  const [items, setItems] = useState<PublicMedicine[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    total: 0,
    page: 1,
    limit,
    totalPages: 1
  });
  const [lastStockUpdatedAt, setLastStockUpdatedAt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [search, setSearch] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('All');
  const [availability, setAvailability] = useState<string>('All');
  const [sort, setSort] = useState<string>('medicineName_asc');
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    publicApi
      .getMedicines({
        search: debouncedSearch,
        category,
        availability,
        sort,
        page,
        limit
      })
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setPagination(res.pagination);
        setCategories(res.categories);
        setLastStockUpdatedAt(res.lastStockUpdatedAt);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load medicine directory.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, category, availability, sort, page, limit]);

  return (
    <div className="space-y-6">
      {/* Sample Data & Prescription Notice */}
      <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <span className="font-semibold">Sample Demo Inventory Notice:</span> Records marked{' '}
            <span className="rounded bg-amber-200/70 px-1.5 py-0.5 text-xs font-semibold">
              Sample Demo
            </span>{' '}
            are fictional placeholders for demonstration and will be replaced with verified store
            stock. Prescription-only medicines are never sold online and require a valid prescription
            at the store counter.
          </div>
        </div>
        {lastStockUpdatedAt && (
          <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
            <Clock className="h-3.5 w-3.5 text-emerald-600" />
            Last Updated: {formatDateTime(lastStockUpdatedAt)}
          </div>
        )}
      </div>

      {/* Search & Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicine, brand, generic, composition..."
            aria-label="Search medicines"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div className="relative md:col-span-3">
          <Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by category"
            className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-8 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={availability}
            onChange={(e) => {
              setAvailability(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by availability"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="All">All Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort medicines"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="medicineName_asc">Name (A–Z)</option>
            <option value="medicineName_desc">Name (Z–A)</option>
            <option value="lastUpdated_desc">Recently Updated</option>
            <option value="availability_asc">In Stock First</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      {!compactHeader && (
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>
            Showing {items.length} of {pagination.total} medicine record(s)
          </span>
          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: Math.min(limit, 6) }).map((_, i) => (
            <div
              key={i}
              className="h-52 animate-pulse rounded-2xl border border-slate-100 bg-slate-100/70 p-5"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-14 text-center">
          <Pill className="h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-slate-800">No medicines matched</h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Try clearing your search or selecting a different category. You can also call or
            WhatsApp the store directly to enquire about specific medicines.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((med) => {
            const inStock = med.availabilityStatus === 'In Stock';
            return (
              <article
                key={med.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {med.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        inStock
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {inStock ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {med.availabilityStatus}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900">{med.medicineName}</h3>
                  <p className="text-xs font-medium text-teal-700">
                    Generic: {med.genericName} • {med.dosageForm}
                  </p>

                  <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Brand:</dt>
                      <dd className="text-right font-medium text-slate-800">{med.brandName}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Manufacturer:</dt>
                      <dd className="text-right font-medium text-slate-800">{med.manufacturer}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="shrink-0 text-slate-500">Composition:</dt>
                      <dd className="text-right font-medium text-slate-700">{med.composition}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    {med.prescriptionRequired && (
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                        Rx Counter Only
                      </span>
                    )}
                    {med.isSampleData && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                        Sample Demo
                      </span>
                    )}
                  </div>
                  <span>Updated: {formatShortDate(med.lastUpdatedAt)}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <span className="px-3 text-sm font-medium text-slate-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
