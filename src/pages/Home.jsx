import Hero from '../components/Hero.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import HotelGrid from '../components/HotelGrid.jsx';
import Loader from '../components/Loader.jsx';
import Pagination from '../components/Pagination.jsx';
import StateMessage from '../components/StateMessage.jsx';
import { useHotels } from '../hooks/useHotels.js';
import './Home.css';

export default function Home() {
  const {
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
    retry,
  } = useHotels();

  return (
    <>
      <Hero resultCount={totalCount} isLoading={isLoading} />
      <SearchFilters filters={filters} onChange={updateFilters} onReset={resetFilters} />

      <section className="container results">
        {isLoading && <Loader />}

        {!isLoading && error && (
          <StateMessage
            icon="⚠️"
            title="We hit some turbulence"
            description={error}
            action={
              <button type="button" className="btn-primary" onClick={retry}>
                Try again
              </button>
            }
          />
        )}

        {!isLoading && !error && hotels.length === 0 && (
          <StateMessage
            icon="🧳"
            title="No stays match those filters"
            description="Try widening your price range or clearing a filter to see more options."
            action={
              <button type="button" className="btn-primary" onClick={resetFilters}>
                Clear filters
              </button>
            }
          />
        )}

        {!isLoading && !error && hotels.length > 0 && (
          <>
            <HotelGrid hotels={hotels} />
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </section>
    </>
  );
}
