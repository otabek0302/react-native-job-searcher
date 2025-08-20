import { useSearch } from "@/contexts/search-context";
import { TextInput, View } from "react-native";

export default function SearchJobs() {
  const { searchQuery, setSearchQuery } = useSearch();

  return (
    <View className="px-4 flex items-center justify-center">
      <View className="w-full">
        {/* Search Input */}
        <View className="mt-2 w-full">
          <TextInput className="w-full h-12 border border-border rounded-xl p-2 bg-background text-text-primary" placeholder="Search for a job by title, company, or location..." placeholderTextColor="#9CA3AF" value={searchQuery} onChangeText={setSearchQuery} clearButtonMode="while-editing" />
        </View>
      </View>
    </View>
  );
}
