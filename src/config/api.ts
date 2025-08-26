// API Configuration
export const API_CONFIG = {
  // Base URL for the backend API
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  
  // Default search options
  DEFAULT_SEARCH_OPTIONS: {
    enableRAG: true,
    category: 'gazette',
    startYear: 2020,
    endYear: new Date().getFullYear(),
    engineType: 'bm25',
  },
  
  // Available document categories
  DOCUMENT_CATEGORIES: [
    { value: 'gazette', label: 'Gazettes' },
    { value: 'acts', label: 'Acts' },
    { value: 'bills', label: 'Bills' },
    { value: 'extra-gazettes', label: 'Extra Gazettes' },
  ],
  
  // Available search engines
  SEARCH_ENGINES: [
    { value: 'bm25', label: 'BM25' },
    { value: 'semantic', label: 'Semantic' },
    { value: 'hybrid', label: 'Hybrid' },
  ],
  
  // Year range for filtering
  YEAR_RANGE: {
    min: 1980,
    max: new Date().getFullYear(),
  },
  
  // API endpoints
  ENDPOINTS: {
    HEALTH: '/health',
    SEARCH: '/extract',
    RAG_SEARCH: '/extract/rag',
    STATS: '/extract/stats',
    YEARS: '/extract/years',
    CONFIG: '/extract/config',
    RAG_STATUS: '/rag/status',
  },
  
  // Request timeouts - Increased for legal document processing
  TIMEOUTS: {
    SEARCH: 300000, // 5 minutes - Legal document search can take time
    HEALTH_CHECK: 10000, // 10 seconds
    STATS: 30000, // 30 seconds
  },
  
  // Retry configuration
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000, // 1 second
  },
} as const;

// Helper function to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Helper function to validate API response
export const validateApiResponse = (response: Response): boolean => {
  return response.ok && response.status >= 200 && response.status < 300;
};

// Error messages for common API issues
export const API_ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error: Unable to connect to the server',
  TIMEOUT_ERROR: 'Request timeout: The server took too long to respond. Legal document searches can take several minutes.',
  SERVER_ERROR: 'Server error: Something went wrong on the server',
  NOT_FOUND: 'Endpoint not found: The requested resource does not exist',
  UNAUTHORIZED: 'Unauthorized: Please check your credentials',
  FORBIDDEN: 'Forbidden: You do not have permission to access this resource',
  VALIDATION_ERROR: 'Validation error: Please check your input',
} as const;
