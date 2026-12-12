import { useState, useEffect } from 'react';

const responseCache = new Map();
const inflightRequests = new Map();

export function clearApiCache() {
  responseCache.clear();
  inflightRequests.clear();
}

function fetchWithDedupe(fetcher, cacheKey) {
  if (!cacheKey) return fetcher();
  if (responseCache.has(cacheKey)) {
    return Promise.resolve(responseCache.get(cacheKey));
  }
  if (inflightRequests.has(cacheKey)) {
    return inflightRequests.get(cacheKey);
  }
  const promise = fetcher()
    .then((result) => {
      responseCache.set(cacheKey, result);
      inflightRequests.delete(cacheKey);
      return result;
    })
    .catch((err) => {
      inflightRequests.delete(cacheKey);
      throw err;
    });
  inflightRequests.set(cacheKey, promise);
  return promise;
}

export function useApi(fetcher, deps = [], cacheKey = null, initialData = null) {
  const hasCached = Boolean(cacheKey && responseCache.has(cacheKey));
  const hasInitial = initialData !== null && initialData !== undefined;
  const [data, setData]       = useState(() => (hasCached ? responseCache.get(cacheKey) : (hasInitial ? initialData : null)));
  const [loading, setLoading] = useState(!hasCached && !hasInitial);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;

    if (cacheKey && responseCache.has(cacheKey)) {
      setData(responseCache.get(cacheKey));
      setLoading(false);
      setError(null);
      return () => { cancelled = true; };
    }

    if (!hasInitial) {
      setLoading(true);
    }
    setError(null);

    fetchWithDedupe(fetcher, cacheKey)
      .then((result) => { if (!cancelled) { setData(result); setLoading(false); } })
      .catch((err)   => {
        if (!cancelled) {
          if (!hasInitial) setError(err);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey, ...deps]);

  return { data, loading, error };
}
