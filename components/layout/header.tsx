import { useTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, TouchableOpacity, View } from "react-native";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <View className="px-4 pt-20 flex items-center justify-center">
      <View className="w-full flex flex-row items-center justify-between">
        <TouchableOpacity className="w-32 h-10 flex flex-row items-center justify-center" onPress={() => router.push("/")}>
          <Image source={require("@/assets/images/logo.png")} resizeMode="contain" className="w-full h-full" />
        </TouchableOpacity>
        <TouchableOpacity className="w-10 h-10 flex items-center justify-center border border-[#1B5FFE] rounded-xl" onPress={toggleTheme}>
          {theme === "dark" ? <Ionicons name="sunny" size={18} className="text-primary" color="#1B5FFE" /> : <Ionicons name="moon" size={18} className="text-primary" color="#1B5FFE" />}
        </TouchableOpacity>
      </View>
    </View>
  );
}
