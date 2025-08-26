import { Download, Eye, FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SearchResult } from "@/services/api";

export interface Document extends SearchResult {
  id?: string; // Optional for backward compatibility
}

interface DocumentCardProps {
  document: Document;
  onView: (document: Document) => void;
  onDownload: (document: Document) => void;
}

export const DocumentCard = ({ document, onView, onDownload }: DocumentCardProps) => {
  const getRelevanceColor = (score: number) => {
    if (score >= 0.8) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    if (score >= 0.6) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
  };

  const getCategoryDisplayName = (category: string) => {
    const categoryMap: Record<string, string> = {
      'gazette': 'Gazette',
      'acts': 'Acts',
      'bills': 'Bills',
      'extra-gazettes': 'Extra Gazettes',
    };
    return categoryMap[category] || category;
  };

  const formatScore = (score: number) => {
    return Math.round(score * 100);
  };

  return (
    <Card className="h-full hover:shadow-elegant transition-all duration-200 border border-border hover:border-primary/30 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {document.name}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary" className="text-xs">
                <FileText className="h-3 w-3 mr-1" />
                {getCategoryDisplayName(document.category)}
              </Badge>
              <Badge 
                className={`text-xs ${getRelevanceColor(document.score)}`}
              >
                {formatScore(document.score)}% match
              </Badge>
              <span className="text-xs text-muted-foreground">{document.year}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
          {document.snippet}
        </p>
        
        {document.relevance_explanation && (
          <div className="mb-4 p-3 bg-muted/50 rounded-md">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">AI Explanation:</span> {document.relevance_explanation}
            </p>
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onView(document)}
            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDownload(document)}
            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          {document.source_url && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(document.source_url, '_blank')}
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};