import { useTeam, useStats, useProcess, useAbout, useServices, useBlogs, useTestimonials, usePortfolio } from '../api/hooks';
import { SiteDataContext } from './useSiteData';

function hasData(loading, error, data) {
  if (loading) return true;
  if (error || data == null) return false;
  return Array.isArray(data) ? data.length > 0 : true;
}

export function SiteDataProvider({ children }) {
  const { data: team,         loading: l1, error: e1 } = useTeam();
  const { data: stats,        loading: l2, error: e2 } = useStats();
  const { data: process,      loading: l3, error: e3 } = useProcess();
  const { data: about,        loading: l4, error: e4 } = useAbout();
  const { data: services,     loading: l5, error: e5 } = useServices();
  const { data: blogs,        loading: l6, error: e6 } = useBlogs();
  const { data: testimonials, loading: l7, error: e7 } = useTestimonials();
  const { data: portfolio,    loading: l8, error: e8 } = usePortfolio();

  return (
    <SiteDataContext.Provider value={{
      hasTeam:         hasData(l1, e1, team),
      hasStats:        hasData(l2, e2, stats),
      hasProcess:      hasData(l3, e3, process),
      hasAbout:        hasData(l4, e4, about),
      hasServices:     hasData(l5, e5, services),
      hasBlog:         hasData(l6, e6, blogs),
      hasTestimonials: hasData(l7, e7, testimonials),
      hasPortfolio:    hasData(l8, e8, portfolio),
    }}>
      {children}
    </SiteDataContext.Provider>
  );
}
