import { useApi } from '../hooks/useApi';
import { api } from './client';

export const useServices      = () => useApi(api.getServices, [], 'services');
export const useTestimonials  = () => useApi(api.getTestimonials, [], 'testimonials');
export const useTeam          = () => useApi(api.getTeam, [], 'team');
export const useBlogs         = () => useApi(api.getBlogs, [], 'blogs');
export const useBlog          = (slug) => useApi(() => api.getBlog(slug), [slug], slug ? `blog:${slug}` : null);
export const useContact       = () => useApi(api.getContact, [], 'contact');
export const useJobs          = () => useApi(api.getJobs, [], 'jobs');
export const usePortfolio     = () => useApi(api.getPortfolio, [], 'portfolio');
export const useStats         = () => useApi(api.getStats, [], 'stats');
export const useProcess       = () => useApi(api.getProcess, [], 'process');
export const useAbout         = () => useApi(api.getAbout, [], 'about');
