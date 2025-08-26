import { useState } from "react";
import { SearchInterface } from "@/components/SearchInterface";
import { SearchResults } from "@/components/SearchResults";
import { DocumentViewer } from "@/components/DocumentViewer";
import { Document } from "@/components/DocumentCard";
import { useSearch } from "@/hooks/use-search";
import { useToast } from "@/hooks/use-toast";
import { Clock, FileText, TrendingUp, Brain } from "lucide-react";

const Index = () => {
  const [hasSearched, setHasSearched] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  
  const { toast } = useToast();
  const {
    searchOptions,
    isSearching,
    searchResults,
    searchError,
    systemStats,
    availableYears,
    isSystemHealthy,
    ragStatus,
    search,
    updateSearchOptions,
  } = useSearch();

  const handleSearch = async (query: string) => {
    setCurrentQuery(query);
    setHasSearched(true);
    
    try {
      await search(query);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document);
    setIsViewerOpen(true);
  };

  const handleDownloadDocument = (document: Document) => {
    // Simulate download
    toast({
      title: "Download started",
      description: `Downloading ${document.name}`,
    });
    
    // In a real app, this would trigger an actual download
    console.log("Downloading document:", document.name);
  };

  const handleBackToSearch = () => {
    setHasSearched(false);
    setCurrentQuery("");
  };

  // Show system status warning if not healthy
  if (!isSystemHealthy && !isSearching) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-red-800 dark:text-red-200 mb-4">
              System Unavailable
            </h1>
            <p className="text-red-700 dark:text-red-300 mb-6">
              The legal document search system is currently unavailable. Please check if the backend service is running.
            </p>
            <div className="text-sm text-red-600 dark:text-red-400">
              <p>Expected backend URL: http://localhost:8000</p>
              <p>Make sure the LK-Legal-IR service is started and accessible.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (hasSearched && !isSearching && searchResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Back to Search */}
          <div className="mb-8">
            <button
              onClick={handleBackToSearch}
              className="text-primary hover:text-primary-glow transition-colors font-medium"
            >
              ← New Search
            </button>
          </div>
          
          <SearchResults
            query={currentQuery}
            searchResults={searchResults}
            onViewDocument={handleViewDocument}
            onDownloadDocument={handleDownloadDocument}
          />
        </div>
        
        <DocumentViewer
          document={selectedDocument}
          isOpen={isViewerOpen}
          onClose={() => setIsViewerOpen(false)}
          onDownload={handleDownloadDocument}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center">
      <div className="container mx-auto px-4">
        <SearchInterface 
          onSearch={handleSearch} 
          isLoading={isSearching}
          searchOptions={searchOptions}
          onSearchOptionsChange={updateSearchOptions}
          availableYears={availableYears?.all_years || []}
          systemStats={systemStats}
        />
        
        {isSearching && (
          <div className="text-center mt-12">
            <div className="max-w-2xl mx-auto">
              {/* Main Loading State */}
              <div className="animate-pulse text-muted-foreground mb-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="text-lg font-medium">Searching legal databases...</span>
                </div>
                
                {/* Progress Information */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>Processing {systemStats?.total_documents?.toLocaleString() || 'thousands of'} legal documents</span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>Using {searchOptions.engineType?.toUpperCase()} search engine</span>
                  </div>
                  
                  {searchOptions.enableRAG && (
                    <div className="flex items-center justify-center gap-2">
                      <Brain className="h-4 w-4" />
                      <span>Preparing AI-powered insights</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Time Estimate */}
              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-blue-800 dark:text-blue-200">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">Estimated time: 1-3 minutes</span>
                </div>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 text-center">
                  This is normal for comprehensive legal document searches
                </p>
              </div>
            </div>
          </div>
        )}

        {/* System Status */}
        {systemStats && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-6 p-4 bg-muted/30 rounded-lg border">
              <div className="text-sm">
                <span className="text-muted-foreground">Documents:</span>
                <span className="ml-2 font-medium">{systemStats.total_documents?.toLocaleString() || 0}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Categories:</span>
                <span className="ml-2 font-medium">{systemStats.categories ? Object.keys(systemStats.categories).length : 0}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Years:</span>
                <span className="ml-2 font-medium">{systemStats.years ? Object.keys(systemStats.years).length : 0}</span>
              </div>
              {ragStatus && (
                <div className="text-sm">
                  <span className="text-muted-foreground">AI Status:</span>
                  <span className={`ml-2 font-medium ${ragStatus.available ? 'text-green-600' : 'text-red-600'}`}>
                    {ragStatus.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
