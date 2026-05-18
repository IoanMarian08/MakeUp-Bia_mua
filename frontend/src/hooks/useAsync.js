import { useCallback, useState } from 'react';

export function useAsync(asyncFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        return await asyncFn(...args);
      } catch (caughtError) {
        setError(caughtError);
        throw caughtError;
      } finally {
        setLoading(false);
      }
    },
    [asyncFn],
  );

  return { run, loading, error };
}
