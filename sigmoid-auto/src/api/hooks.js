import { useApi } from '../hooks/useApi';
import { api } from './client';
import fallbackData from '../data/fallbackData.json';

export const useServices      = () => useApi(api.getServices, [], 'services', fallbackData.services);
export const useTestimonials  = () => useApi(api.getTestimonials, [], 'testimonials', fallbackData.testimonials);
export const useTeam          = () => useApi(api.getTeam, [], 'team', fallbackData.team);
export const useBlogs         = () => useApi(api.getBlogs, [], 'blogs', fallbackData.blogs);
export const useBlog          = (slug) =>
  useApi(() => api.getBlog(slug), [slug], slug ? `blog:${slug}` : null, slug ? (fallbackData.blogBySlug[slug] ?? null) : null);
export const useContact       = () => useApi(api.getContact, [], 'contact', fallbackData.contact);
export const useJobs          = () => useApi(api.getJobs, [], 'jobs', fallbackData.jobs);
export const usePortfolio     = () => useApi(api.getPortfolio, [], 'portfolio', fallbackData.portfolio);
export const useStats         = () => useApi(api.getStats, [], 'stats', fallbackData.stats);
export const useProcess       = () => useApi(api.getProcess, [], 'process', fallbackData.process);
export const useAbout         = () => useApi(api.getAbout, [], 'about', fallbackData.about);
