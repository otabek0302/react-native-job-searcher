import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const NotFound = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">404</Text>
      <Text className="text-lg">Page not found</Text>
      <Text className="text-sm">The page you are looking for does not exist.</Text>
      <TouchableOpacity className="bg-primary p-2 rounded-md" onPress={() => router.push("/")}>
        <Text className="text-white">Go back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NotFound;
