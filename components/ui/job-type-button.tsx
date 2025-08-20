import { useSearch } from "@/contexts/search-context";
import { Text, TouchableOpacity } from "react-native";

interface JobTypeButtonProps {
  label: string;
  value: string;
}

export default function JobTypeButton({ label, value }: JobTypeButtonProps) {
  const { selectedJobType, setSelectedJobType } = useSearch();
  
  const handlePress = () => {
    if (selectedJobType === value) {
      setSelectedJobType("");
    } else {
      setSelectedJobType(value);
    }
  };
  
  return (
    <TouchableOpacity className={`px-4 py-3 rounded-xl border transition-all ${selectedJobType === value ? "bg-primary border-primary shadow-lg" : "bg-surface border-border hover:border-primary/50"}`} onPress={handlePress} activeOpacity={0.7}>
      <Text className={`text-sm font-semibold ${selectedJobType === value ? "text-white" : "text-text-primary"}`}>{label}</Text>
    </TouchableOpacity>
  );
}
