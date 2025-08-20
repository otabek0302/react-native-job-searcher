import { useFetch } from "@/hook/useFetch";
import { JobData } from "@/lib/types";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import JobCart from "../ui/job-cart";

export default function PopularJobs() {
  const { data, loading, error } = useFetch("https://remotive.com/api/remote-jobs", "software-dev", "", 10);

  if (loading) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Popular Jobs</Text>
        <View className="flex-1 justify-center items-center py-8">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Popular Jobs</Text>
        <Text className="text-red-500">Error: {error}</Text>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Popular Jobs</Text>
        <Text className="text-text-secondary">No popular jobs found</Text>
      </View>
    );
  }

  return (
    <View className="px-4 py-4 bg-background">
      <Text className="mb-2 text-text-primary text-2xl font-bold">Popular Jobs</Text>
      <FlatList data={data as JobData[]} renderItem={({ item }) => <JobCart job={item} />} keyExtractor={(item) => item.id.toString()} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }} ItemSeparatorComponent={() => <View style={{ width: 10 }} />} />
    </View>
  );
}
