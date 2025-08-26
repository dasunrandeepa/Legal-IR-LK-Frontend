import { X, Download, ExternalLink, FileText, Calendar, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Document } from "./DocumentCard";

interface DocumentViewerProps {
  document: Document | null;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (document: Document) => void;
}

export const DocumentViewer = ({ document, isOpen, onClose, onDownload }: DocumentViewerProps) => {
  if (!document) return null;

  const getCategoryDisplayName = (category: string) => {
    const categoryMap: Record<string, string> = {
      'gazette': 'Gazette',
      'acts': 'Acts',
      'bills': 'Bills',
      'extra-gazettes': 'Extra Gazettes',
    };
    return categoryMap[category] || category;
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 0.8) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    if (score >= 0.6) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-xl font-semibold mb-2">
                {document.name}
              </DialogTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  {getCategoryDisplayName(document.category)}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {document.year}
                </Badge>
                <Badge 
                  className={`flex items-center gap-1 ${getRelevanceColor(document.score)}`}
                >
                  <Target className="h-3 w-3" />
                  {Math.round(document.score * 100)}% relevance
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownload(document)}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              {document.source_url && (
                <Button variant="outline" size="sm" asChild>
                  <a href={document.source_url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open Original
                  </a>
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Document Snippet */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2 text-foreground">Document Excerpt</h3>
              <p className="text-muted-foreground leading-relaxed">{document.snippet}</p>
            </div>
            
            {/* AI Explanation if available */}
            {document.relevance_explanation && (
              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold mb-2 text-foreground flex items-center gap-2">
                  <span className="text-blue-600 dark:text-blue-400">🤖</span>
                  AI Relevance Explanation
                </h3>
                <p className="text-blue-800 dark:text-blue-200 leading-relaxed">
                  {document.relevance_explanation}
                </p>
              </div>
            )}
            
            {/* Document Metadata */}
            <div className="bg-muted/30 p-4 rounded-lg">
              <h3 className="font-semibold mb-3 text-foreground">Document Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Category:</span>
                  <div className="font-medium">{getCategoryDisplayName(document.category)}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Year:</span>
                  <div className="font-medium">{document.year}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Relevance Score:</span>
                  <div className="font-medium">{Math.round(document.score * 100)}%</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Source:</span>
                  <div className="font-medium">
                    {document.source_url ? (
                      <a 
                        href={document.source_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        View Original Document
                      </a>
                    ) : (
                      'Not available'
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Note about full content */}
            <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
              <h3 className="font-semibold mb-2 text-foreground flex items-center gap-2">
                <span className="text-amber-600 dark:text-amber-400">ℹ️</span>
                Note
              </h3>
              <p className="text-amber-800 dark:text-amber-200 text-sm">
                This viewer shows the most relevant excerpt from the document. To access the full content, 
                please use the "Open Original" button above to view the complete document from the source.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};