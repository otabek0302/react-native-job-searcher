import { useFetch } from "@/hook/useFetch";
import { CategoryData } from "@/lib/types";
import { ActivityIndicator, Text, View } from "react-native";
import CategoryCart from "../ui/category-cart";

export default function CategoryJobs() {
  const { data, loading, error } = useFetch("https://remotive.com/api/remote-jobs/categories", "", "", 0);

  if (loading) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Job Categories</Text>
        <View className="flex-1 justify-center items-center py-8">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Job Categories</Text>
        <Text className="text-red-500">Error: {error}</Text>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View className="px-4 py-6 bg-background">
        <Text className="mb-2 text-primary text-2xl font-bold">Job Categories</Text>
        <Text className="text-text-secondary">No categories found</Text>
      </View>
    );
  }

  return (
    <View className="px-4 py-4 bg-background">
      <Text className="mb-2 text-primary text-2xl font-bold">Job Categories</Text>
      <View className="flex flex-col gap-2">
        {data.map((item: CategoryData) => (
          <CategoryCart key={item.id} category={item.name || ""} />
        ))}
      </View>
    </View>
  );
}
