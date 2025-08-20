import { createContext, useCallback, useContext, useState } from "react";

interface SearchContextType {
  searchQuery: string;
  selectedJobType: string;
  setSearchQuery: (query: string) => void;
  setSelectedJobType: (jobType: string) => void;
  clearSearch: () => void;
  hasActiveFilters: boolean;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setSelectedJobType("");
  }, []);

  const hasActiveFilters = searchQuery.length > 0;

  return (
    <SearchContext.Provider value={{ searchQuery, selectedJobType, setSearchQuery, setSelectedJobType, clearSearch, hasActiveFilters }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};
