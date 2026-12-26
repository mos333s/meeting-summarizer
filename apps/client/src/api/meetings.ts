import { apiInstance } from './instance';
import type { IAnalysisResult, IAnalyzeRequest } from '@/types/meeting';

export const meetingsApi = {
  analyze: async (payload: IAnalyzeRequest): Promise<IAnalysisResult> => {
    const { data } = await apiInstance.post<IAnalysisResult>('meetings/analyze', payload);
    return data;
  },
};
