import JobCart from "@/components/ui/job-cart";
import { useFetch } from "@/hook/useFetch";
import { JobData } from "@/lib/types";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Category() {
  const [category, setCategory] = useState("");
  const { slug } = useLocalSearchParams();

  useEffect(() => {
    setCategory(slug as string);
  }, [slug]);

  const { data, loading, error } = useFetch("https://remotive.com/api/remote-jobs", category, "", 0);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <ActivityIndicator size="large" color="#007AFF" />
        <Text className="mt-4 text-text-secondary">Loading job details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center px-4 bg-background">
        <Text className="text-red-500 text-lg text-center">Error: {error}</Text>
        <Text className="text-text-secondary text-center mt-2">Unable to load job details</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View className="flex-1 justify-center items-center px-4 bg-background">
        <Text className="text-text-primary text-lg text-center">Job not found</Text>
        <Text className="text-text-secondary text-center mt-2">The job you&apos;re looking for doesn&apos;t exist</Text>
      </View>
    );
  }

  return (
    <View className="px-4 py-4 mb-10 bg-background">
      <Text className="mb-2 text-text-primary text-2xl font-bold capitalize">{category}</Text>
      <FlatList data={data as JobData[]} renderItem={({ item }) => <JobCart job={item} full={true} />} keyExtractor={(item) => item.id.toString()} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 10 }} ItemSeparatorComponent={() => <View style={{ width: 10 }} />} />
    </View>
  );
}
