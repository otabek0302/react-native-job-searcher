import { useSearch } from "@/contexts/search-context";
import { useFetch } from "@/hook/useFetch";
import { JobData } from "@/lib/types";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import SearchResultsCart from "../ui/search-results-cart";

export default function SearchResultsJobs() {
  const { searchQuery } = useSearch();

  const { data, loading, error } = useFetch("https://remotive.com/api/remote-jobs", "", searchQuery, 0);

  if (loading) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Search Results</Text>
        <View className="flex-1 justify-center items-center py-8">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Search Results</Text>
        <Text className="text-red-500">Error: {error}</Text>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Search Results</Text>
        <Text className="text-text-secondary text-center">No jobs found matching &quot;{searchQuery}&quot;</Text>
      </View>
    );
  }

  return (
    <View className="px-4 pt-4 pb-36 bg-background">
      <Text className="mb-4 text-primary text-2xl font-bold">Search Results</Text>
      <Text className="mb-4 text-text-secondary text-sm">
        Found {data.length} job{data.length !== 1 ? "s" : ""} matching &quot;{searchQuery}&quot;
      </Text>
      <FlatList data={data as JobData[]} renderItem={({ item }) => <SearchResultsCart job={item} />} keyExtractor={(item) => item.id.toString()} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }} />
    </View>
  );
}
