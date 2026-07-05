import { useEffect, useState, useCallback } from 'react';
import { fetchHotels } from '../api/hotelApi';

const PAGE_SIZE = 12;

const DEFAULT_FILTERS = {
  search: '',
  location: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  sortBy: '-rating',
};

/**
 * Drives the hotel listing: filters, sorting, and page-based pagination
 * on top of the API's limit/skip mechanism.
 */
export function useHotels() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [hotels, setHotels] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadHotels = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { hotels: results, count } = await fetchHotels({
        search: filters.search || undefined,
        location: filters.location || undefined,
        min_price: filters.minPrice || undefined,
        max_price: filters.maxPrice || undefined,
        min_rating: filters.minRating || undefined,
        order_by: filters.sortBy || undefined,
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      });
      setHotels(results);
      setTotalCount(count);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading hotels.');
      setHotels([]);
    } finally {
      setIsLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    loadHotels();
  }, [loadHotels]);

  const updateFilters = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setPage(1); // reset to first page whenever filters change
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return {
    hotels,
    isLoading,
    error,
    filters,
    updateFilters,
    resetFilters,
    page,
    setPage,
    totalPages,
    totalCount,
    pageSize: PAGE_SIZE,
    retry: loadHotels,
  };
}
