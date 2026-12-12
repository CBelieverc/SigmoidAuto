import { createContext, useContext } from 'react';

export const SiteDataContext = createContext({
  hasTeam: true,
  hasStats: true,
  hasProcess: true,
  hasAbout: true,
  hasServices: true,
  hasBlog: true,
  hasTestimonials: true,
  hasPortfolio: true,
});

export const useSiteData = () => useContext(SiteDataContext);
