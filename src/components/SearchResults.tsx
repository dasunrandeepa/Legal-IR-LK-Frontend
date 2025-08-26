import { DocumentCard, Document } from "./DocumentCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, FileText, TrendingUp, Brain, AlertCircle } from "lucide-react";
import { ExtractionResponse, RAGExtractionResponse } from "@/services/api";

interface SearchResultsProps {
  query: string;
  searchResults: ExtractionResponse | RAGExtractionResponse;
  onViewDocument: (document: Document) => void;
  onDownloadDocument: (document: Document) => void;
}

export const SearchResults = ({ 
  query, 
  searchResults, 
  onViewDocument, 
  onDownloadDocument 
}: SearchResultsProps) => {
  const isRAGEnhanced = 'rag_enhanced' in searchResults && searchResults.rag_enhanced;
  const ragResponse = isRAGEnhanced ? (searchResults as RAGExtractionResponse).rag_response : null;
  
  const generateSummary = () => {
    if (ragResponse && ragResponse.generated_content) {
      return ragResponse.generated_content;
    }
    
    // Fallback summary based on query
    const queryLower = query.toLowerCase();
    if (queryLower.includes('employment') || queryLower.includes('labor')) {
      return "The search results reveal comprehensive information about employment and labor law, including wrongful termination standards, discrimination protections, and workplace regulations.";
    } else if (queryLower.includes('contract') || queryLower.includes('agreement')) {
      return "Your query returned detailed analysis of contract law principles, with particular emphasis on force majeure clauses and their interpretation in commercial agreements.";
    } else if (queryLower.includes('privacy') || queryLower.includes('data')) {
      return "The search identified current privacy law requirements, especially GDPR compliance obligations and data protection regulations.";
    } else if (queryLower.includes('patent') || queryLower.includes('intellectual')) {
      return "The results focus on intellectual property law, specifically patent eligibility and strategies for successful patent applications.";
    } else if (queryLower.includes('corporate') || queryLower.includes('business')) {
      return "Corporate law search results emphasize director fiduciary duties and business judgment rules as applied by courts.";
    } else if (queryLower.includes('securities') || queryLower.includes('investment')) {
      return "The securities law results detail private placement exemptions and compliance requirements for different types of offerings.";
    }
    
    return `Based on your search query "${query}", the system has identified relevant legal documents covering various aspects of the law. The results include case law, regulations, and legal analyses that provide comprehensive coverage of the topics most relevant to your inquiry.`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Search Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">
          Search Results for: <span className="text-primary">"{query}"</span>
        </h2>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            {searchResults.results.length} documents
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {searchResults.total_documents_searched.toLocaleString()} documents searched
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            {searchResults.engine_used.toUpperCase()} engine
          </div>
          {isRAGEnhanced && (
            <div className="flex items-center gap-1">
              <Brain className="h-4 w-4" />
              AI Enhanced
            </div>
          )}
        </div>
      </div>

      {/* Overall Summary */}
      <Card className="border-2 border-primary/20 bg-gradient-to-r from-background to-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            {isRAGEnhanced ? <Brain className="h-5 w-5" /> : <TrendingUp className="h-5 w-5" />}
            {isRAGEnhanced ? 'AI-Generated Summary' : 'Summary'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{generateSummary()}</p>
          
          {/* RAG-specific information */}
          {ragResponse && (
            <div className="mt-4 p-4 bg-muted/50 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">AI Analysis Details</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Confidence:</span>
                  <div className="font-medium">{Math.round(ragResponse.confidence_score * 100)}%</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Query Type:</span>
                  <div className="font-medium">{ragResponse.query_type}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Sources:</span>
                  <div className="font-medium">{ragResponse.sources_used.length}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Generation Time:</span>
                  <div className="font-medium">{ragResponse.generation_time_ms}ms</div>
                </div>
              </div>
              
              {ragResponse.is_fallback && (
                <div className="mt-3 p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-md">
                  <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Fallback Response</span>
                  </div>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                    {ragResponse.fallback_reason || "AI enhancement was not available, showing standard results."}
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Stats */}
      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="text-sm">
          {searchResults.results.length} most relevant documents
        </Badge>
        <span className="text-sm text-muted-foreground">
          Sorted by relevance score
        </span>
        {searchResults.filter_applied.category && (
          <Badge variant="outline" className="text-sm">
            Category: {searchResults.filter_applied.category}
          </Badge>
        )}
        {searchResults.filter_applied.start_year && (
          <Badge variant="outline" className="text-sm">
            From: {searchResults.filter_applied.start_year}
          </Badge>
        )}
        {searchResults.filter_applied.end_year && (
          <Badge variant="outline" className="text-sm">
            To: {searchResults.filter_applied.end_year}
          </Badge>
        )}
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {searchResults.results.map((document, index) => (
          <DocumentCard
            key={`${document.name}-${index}`}
            document={document}
            onView={onViewDocument}
            onDownload={onDownloadDocument}
          />
        ))}
      </div>
    </div>
  );
};