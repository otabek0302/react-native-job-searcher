import { Text, View } from "react-native";

export default function SkillTag({ tag }: { tag: string }) {
  return (
    <View className="border border-primary px-4 py-1.5 rounded-[8px]">
      <Text className="text-sm text-primary font-medium">{tag}</Text>
    </View>
  );
}
