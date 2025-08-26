// API service for communicating with the LK-Legal-IR backend
import { API_CONFIG, getApiUrl, validateApiResponse, API_ERROR_MESSAGES } from '@/config/api';

export interface SearchRequest {
  query: string;
  top_k?: number;
  category?: string;
  start_year?: number;
  end_year?: number;
  engine_type?: string;
}

export interface SearchResult {
  name: string;
  source_url: string;
  score: number;
  snippet: string;
  year: number;
  category: string;
  relevance_explanation?: string;
}

export interface DocumentFilter {
  category?: string;
  start_year?: number;
  end_year?: number;
}

export interface ExtractionResponse {
  query: string;
  results: SearchResult[];
  total_documents_searched: number;
  filter_applied: DocumentFilter;
  engine_used: string;
}

export interface RAGEnhancedResponse {
  original_query: string;
  search_results: SearchResult[];
  generated_content: string;
  query_type: string;
  sources_used: string[];
  citations: RAGCitation[];
  confidence_score: number;
  generation_time_ms: number;
  is_fallback: boolean;
  fallback_reason?: string;
  from_cache: boolean;
}

export interface RAGCitation {
  document_name: string;
  citation_text: string;
  citation_type: string;
}

export interface RAGExtractionResponse {
  query: string;
  results: SearchResult[];
  total_documents_searched: number;
  filter_applied: DocumentFilter;
  engine_used: string;
  rag_enhanced: boolean;
  rag_available: boolean;
  rag_response?: RAGEnhancedResponse;
  rag_provider_used?: string;
}

export interface SystemStats {
  total_documents: number;
  categories: Record<string, number>;
  years: Record<string, number>;
  loading_config: {
    categories: string[];
    start_year: number;
    end_year: number;
    max_documents_per_category?: number;
    max_total_documents?: number;
    sample_ratio?: number;
    lazy_loading: boolean;
  };
}

export interface AvailableYears {
  total_years: number;
  years_by_category: Record<string, number[]>;
  all_years: number[];
}

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_CONFIG.BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeout?: number
  ): Promise<T> {
    const url = getApiUrl(endpoint);
    const requestTimeout = timeout || API_CONFIG.TIMEOUTS.SEARCH;
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), requestTimeout);
      
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        signal: controller.signal,
        ...options,
      });

      clearTimeout(timeoutId);

      if (!validateApiResponse(response)) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail || `HTTP error! status: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error(API_ERROR_MESSAGES.TIMEOUT_ERROR);
        }
        throw error;
      }
      throw new Error(API_ERROR_MESSAGES.NETWORK_ERROR);
    }
  }

  // Health check
  async healthCheck(): Promise<{ status: string }> {
    return this.request<{ status: string }>(
      API_CONFIG.ENDPOINTS.HEALTH, 
      {}, 
      API_CONFIG.TIMEOUTS.HEALTH_CHECK
    );
  }

  // Legacy search endpoint
  async legacySearch(query: string, topK: number = 10): Promise<any> {
    return this.request('/search', {
      method: 'POST',
      body: JSON.stringify({ query, top_k: topK }),
    }, API_CONFIG.TIMEOUTS.SEARCH);
  }

  // Main document extraction endpoint
  async extractDocuments(request: SearchRequest): Promise<ExtractionResponse> {
    return this.request<ExtractionResponse>(
      API_CONFIG.ENDPOINTS.SEARCH, 
      {
        method: 'POST',
        body: JSON.stringify(request),
      },
      API_CONFIG.TIMEOUTS.SEARCH
    );
  }

  // RAG-enhanced document extraction
  async extractDocumentsWithRAG(request: SearchRequest & { enable_rag?: boolean }): Promise<RAGExtractionResponse> {
    return this.request<RAGExtractionResponse>(
      API_CONFIG.ENDPOINTS.RAG_SEARCH, 
      {
        method: 'POST',
        body: JSON.stringify(request),
      },
      API_CONFIG.TIMEOUTS.SEARCH
    );
  }

  // Get system statistics
  async getSystemStats(): Promise<SystemStats> {
    return this.request<SystemStats>(
      API_CONFIG.ENDPOINTS.STATS, 
      {}, 
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Get available years
  async getAvailableYears(category?: string): Promise<AvailableYears> {
    const params = category ? `?category=${encodeURIComponent(category)}` : '';
    return this.request<AvailableYears>(
      `${API_CONFIG.ENDPOINTS.YEARS}${params}`, 
      {}, 
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Get document configuration
  async getDocumentConfig(): Promise<any> {
    return this.request(
      API_CONFIG.ENDPOINTS.CONFIG, 
      {}, 
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Update document configuration
  async updateDocumentConfig(config: Partial<{
    categories: string[];
    start_year: number;
    end_year: number;
    max_documents_per_category: number;
    max_total_documents: number;
    sample_ratio: number;
    lazy_loading: boolean;
  }>): Promise<any> {
    return this.request(
      API_CONFIG.ENDPOINTS.CONFIG, 
      {
        method: 'POST',
        body: JSON.stringify(config),
      },
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Reload documents
  async reloadDocuments(): Promise<any> {
    return this.request(
      '/extract/reload', 
      {
        method: 'POST',
      },
      API_CONFIG.TIMEOUTS.SEARCH
    );
  }

  // Get RAG service status
  async getRAGStatus(): Promise<any> {
    return this.request(
      API_CONFIG.ENDPOINTS.RAG_STATUS, 
      {}, 
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Update RAG configuration
  async updateRAGConfig(config: any): Promise<any> {
    return this.request(
      '/rag/config', 
      {
        method: 'POST',
        body: JSON.stringify(config),
      },
      API_CONFIG.TIMEOUTS.STATS
    );
  }

  // Clear RAG cache
  async clearRAGCache(): Promise<any> {
    return this.request(
      '/rag/clear-cache', 
      {
        method: 'POST',
      },
      API_CONFIG.TIMEOUTS.STATS
    );
  }
}

export const apiService = new ApiService();
export default apiService;
