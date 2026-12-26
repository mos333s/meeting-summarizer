import { meetingsApi } from '@/api/meetings';
import type { IAnalysisResult } from '@/types/meeting';
import { useCallback, useState } from 'react';

export function useAnalyzeMeeting() {
  const [data, setData] = useState<IAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async (transcript: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await meetingsApi.analyze({ transcript });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка при анализе встречи');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { data, isLoading, error, analyze };
}
