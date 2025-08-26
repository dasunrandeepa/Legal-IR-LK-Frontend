import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiService, SearchRequest, ExtractionResponse, RAGExtractionResponse } from '@/services/api';
import { useToast } from '@/hooks/use-toast';
import { API_CONFIG } from '@/config/api';

export interface SearchOptions {
  enableRAG?: boolean;
  category?: string;
  startYear?: number;
  endYear?: number;
  engineType?: string;
}

export const useSearch = () => {
  const [searchOptions, setSearchOptions] = useState<SearchOptions>(API_CONFIG.DEFAULT_SEARCH_OPTIONS);

  const { toast } = useToast();

  // System stats query
  const systemStatsQuery = useQuery({
    queryKey: ['system-stats'],
    queryFn: () => apiService.getSystemStats(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: API_CONFIG.RETRY.MAX_ATTEMPTS,
  });

  // Available years query
  const availableYearsQuery = useQuery({
    queryKey: ['available-years', searchOptions.category],
    queryFn: () => apiService.getAvailableYears(searchOptions.category),
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: API_CONFIG.RETRY.MAX_ATTEMPTS,
  });

  // Search mutation
  const searchMutation = useMutation({
    mutationFn: async (query: string) => {
      const request: SearchRequest = {
        query,
        top_k: 10,
        category: searchOptions.category,
        start_year: searchOptions.startYear,
        end_year: searchOptions.endYear,
        engine_type: searchOptions.engineType,
      };

      if (searchOptions.enableRAG) {
        return apiService.extractDocumentsWithRAG({ ...request, enable_rag: true });
      } else {
        return apiService.extractDocuments(request);
      }
    },
    onSuccess: (data: ExtractionResponse | RAGExtractionResponse) => {
      toast({
        title: "Search completed",
        description: `Found ${data.results.length} relevant documents`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    },
  });

  // Health check query
  const healthQuery = useQuery({
    queryKey: ['health'],
    queryFn: () => apiService.healthCheck(),
    refetchInterval: 30 * 1000, // Check every 30 seconds
    retry: 1,
  });

  // RAG status query
  const ragStatusQuery = useQuery({
    queryKey: ['rag-status'],
    queryFn: () => apiService.getRAGStatus(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: API_CONFIG.RETRY.MAX_ATTEMPTS,
  });

  const updateSearchOptions = (newOptions: Partial<SearchOptions>) => {
    setSearchOptions(prev => ({ ...prev, ...newOptions }));
  };

  const search = async (query: string) => {
    if (!query.trim()) return;
    
    try {
      await searchMutation.mutateAsync(query);
    } catch (error) {
      // Error is handled by the mutation's onError
      console.error('Search failed:', error);
    }
  };

  const isSearching = searchMutation.isPending;
  const searchResults = searchMutation.data;
  const searchError = searchMutation.error;

  return {
    // State
    searchOptions,
    isSearching,
    searchResults,
    searchError,
    
    // Queries
    systemStats: systemStatsQuery.data,
    availableYears: availableYearsQuery.data,
    isSystemHealthy: healthQuery.data?.status === 'ok',
    ragStatus: ragStatusQuery.data,
    
    // Loading states
    isLoadingStats: systemStatsQuery.isLoading,
    isLoadingYears: availableYearsQuery.isLoading,
    isLoadingHealth: healthQuery.isLoading,
    isLoadingRAGStatus: ragStatusQuery.isLoading,
    
    // Error states
    statsError: systemStatsQuery.error,
    yearsError: availableYearsQuery.error,
    healthError: healthQuery.error,
    ragStatusError: ragStatusQuery.error,
    
    // Actions
    search,
    updateSearchOptions,
    
    // Mutations
    searchMutation,
  };
};
