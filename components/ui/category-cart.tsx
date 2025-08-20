import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";

export default function CategoryCart({ category }: { category: string }) {
  const router = useRouter();

  const handleRoute = () => {
    router.push(`/category/${category}` as any);
  };

  return (
    <TouchableOpacity className="px-4 py-4 border border-primary rounded-xl" onPress={handleRoute}>
      <Text className="text-base text-primary font-bold capitalize">{category}</Text>
    </TouchableOpacity>
  );
}
