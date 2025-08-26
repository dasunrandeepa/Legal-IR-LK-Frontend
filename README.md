# Legal Information Retrieval Frontend

This is the frontend application for the LK-Legal-IR (Sri Lankan Legal Information Retrieval) system. It provides a modern, responsive interface for searching and viewing legal documents with AI-powered insights.

## Features

- **Advanced Search Interface**: Search through legal documents with customizable filters
- **Multiple Document Categories**: Support for Gazettes, Acts, Bills, and Extra Gazettes
- **Year Range Filtering**: Filter documents by publication year
- **Multiple Search Engines**: BM25, Semantic, and Hybrid search options
- **AI-Powered Insights**: RAG (Retrieval-Augmented Generation) enhancement for intelligent summaries
- **Real-time System Status**: Monitor backend health and document availability
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Prerequisites

- Node.js 18+ and npm/bun
- LK-Legal-IR backend service running (see backend documentation)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

2. **Configure Backend Connection**
   Create a `.env` file in the frontend directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   # or
   bun run build
   ```

## Backend Integration

The frontend connects to the LK-Legal-IR backend API with the following endpoints:

- **Health Check**: `/health` - System availability
- **Document Search**: `/extract` - Main search functionality
- **RAG Enhancement**: `/extract/rag` - AI-powered insights
- **System Stats**: `/extract/stats` - Document statistics
- **Configuration**: `/extract/config` - System settings

## Search Options

### Basic Search
- Enter your legal query in the search box
- Results are automatically ranked by relevance

### Advanced Options
- **Document Category**: Choose from Gazettes, Acts, Bills, or Extra Gazettes
- **Year Range**: Filter by start and end years
- **Search Engine**: Select BM25, Semantic, or Hybrid search
- **AI Enhancement**: Enable/disable RAG-powered insights

## Document Viewing

- **Search Results**: View ranked list of relevant documents
- **Document Cards**: See snippets, relevance scores, and metadata
- **Detailed View**: Click to view full document information
- **Source Links**: Access original documents via source URLs

## System Status

The interface displays real-time information about:
- Total documents loaded
- Available categories and years
- AI service availability
- Search engine status

## Troubleshooting

### Backend Connection Issues
- Ensure the LK-Legal-IR service is running
- Check the API base URL in your `.env` file
- Verify the backend is accessible at the configured URL

### Search Problems
- Check if documents are loaded in the backend
- Verify category and year filters are valid
- Ensure the selected search engine is available

### AI Enhancement Issues
- Check RAG service status in the system info
- Verify LLM provider configuration in the backend
- Check API keys and service availability

## Development

### Project Structure
```
src/
├── components/          # UI components
├── hooks/              # Custom React hooks
├── services/           # API service layer
├── pages/              # Page components
└── data/               # Mock data (for development)
```

### Key Components
- `SearchInterface`: Main search form with advanced options
- `SearchResults`: Display search results and AI insights
- `DocumentCard`: Individual document result card
- `DocumentViewer`: Detailed document view modal

### State Management
- Uses React Query for server state management
- Custom hooks for search functionality
- Local state for UI interactions

## Contributing

1. Follow the existing code style and patterns
2. Add proper TypeScript types for new features
3. Test with both mock data and real backend
4. Update documentation for new features

## License

This project is part of the LK-Legal-IR system. See the main project license for details.
