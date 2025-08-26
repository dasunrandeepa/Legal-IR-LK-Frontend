import { useState } from "react";
import { Search, Settings, ChevronDown, ChevronUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { SearchOptions } from "@/hooks/use-search";
import { API_CONFIG } from "@/config/api";

interface SearchInterfaceProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  searchOptions: SearchOptions;
  onSearchOptionsChange: (options: Partial<SearchOptions>) => void;
  availableYears?: number[];
  systemStats?: any;
}

export const SearchInterface = ({ 
  onSearch, 
  isLoading = false, 
  searchOptions, 
  onSearchOptionsChange,
  availableYears = [],
  systemStats
}: SearchInterfaceProps) => {
  const [query, setQuery] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const yearOptions = Array.from(
    { length: API_CONFIG.YEAR_RANGE.max - API_CONFIG.YEAR_RANGE.min + 1 }, 
    (_, i) => API_CONFIG.YEAR_RANGE.max - i
  );

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold pb-2 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Legal Information Retrieval
        </h1>
        <p className="text-xl text-muted-foreground">
          Search through Sri Lankan legal documents with AI-powered insights
        </p>
        
        {/* System Status */}
        {systemStats && (
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>📚 {systemStats.total_documents?.toLocaleString() || 0} documents loaded</span>
            <span>🔍 {systemStats.categories ? Object.keys(systemStats.categories).length : 0} categories</span>
            <span>📅 {systemStats.years ? Object.keys(systemStats.years).length : 0} years</span>
          </div>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main Search Input */}
        <div className="relative flex items-center">
          <Input
            type="text"
            placeholder="Enter your legal query..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-14 text-lg pl-6 pr-24 border-2 border-border hover:border-primary/30 focus:border-primary transition-colors shadow-subtle"
            disabled={isLoading}
          />
          <Button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="absolute right-2 h-10 px-6 bg-primary hover:bg-primary-glow transition-all duration-200 shadow-primary"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground"></div>
            ) : (
              <Search className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Search Latency Notice */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm text-blue-800 dark:text-blue-200">
              Legal document searches may take 1-3 minutes due to the large corpus size
            </span>
          </div>
        </div>

        {/* Advanced Options Toggle */}
        <div className="flex justify-center">
          <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
            <CollapsibleTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Settings className="h-4 w-4" />
                Advanced Options
                {showAdvanced ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CollapsibleTrigger>
            
            <CollapsibleContent className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg border">
                {/* Category Selection */}
                <div className="space-y-2">
                  <Label htmlFor="category">Document Category</Label>
                  <Select
                    value={searchOptions.category}
                    onValueChange={(value) => onSearchOptionsChange({ category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {API_CONFIG.DOCUMENT_CATEGORIES.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Start Year */}
                <div className="space-y-2">
                  <Label htmlFor="startYear">Start Year</Label>
                  <Select
                    value={searchOptions.startYear?.toString()}
                    onValueChange={(value) => onSearchOptionsChange({ startYear: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Start year" />
                    </SelectTrigger>
                    <SelectContent>
                      {yearOptions.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* End Year */}
                <div className="space-y-2">
                  <Label htmlFor="endYear">End Year</Label>
                  <Select
                    value={searchOptions.endYear?.toString()}
                    onValueChange={(value) => onSearchOptionsChange({ endYear: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="End year" />
                    </SelectTrigger>
                    <SelectContent>
                      {yearOptions.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Engine Type */}
                <div className="space-y-2">
                  <Label htmlFor="engineType">Search Engine</Label>
                  <Select
                    value={searchOptions.engineType}
                    onValueChange={(value) => onSearchOptionsChange({ engineType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Engine type" />
                    </SelectTrigger>
                    <SelectContent>
                      {API_CONFIG.SEARCH_ENGINES.map((engine) => (
                        <SelectItem key={engine.value} value={engine.value}>
                          {engine.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* RAG Toggle */}
                <div className="flex items-center space-x-2 col-span-full">
                  <Switch
                    id="enableRAG"
                    checked={searchOptions.enableRAG}
                    onCheckedChange={(checked) => onSearchOptionsChange({ enableRAG: checked })}
                  />
                  <Label htmlFor="enableRAG" className="text-sm">
                    Enable AI-powered insights and explanations
                  </Label>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </form>
    </div>
  );
};