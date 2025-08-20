import { JobData } from "@/lib/types";
import { checkImageURL } from "@/lib/utils";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function JobCart({ job, full }: { job: JobData, full?: boolean }) {
  const handleRoute = () => {
    router.push(`/job-details/${job.id}` as any);
  };

  return (
    <TouchableOpacity className={`${full ? "w-full" : "w-72"} p-4 rounded-xl shadow-md gap-2 border border-border bg-surface`} onPress={handleRoute}>
      <View className="flex-row items-center gap-2">
        <View className="relative w-16 h-16 border border-border rounded-2xl overflow-hidden">
          <Image source={{ uri: checkImageURL(job.company_logo || "") ? job.company_logo || "" : "https://t4.ftcdn.net/jpg/05/05/61/73/360_F_505617309_NN1CW7diNmGXJfMicpY9eXHKV4sqzO5H.jpg" }} resizeMode="cover" className="absolute top-0 left-0 w-full h-full" />
        </View>
        <Text className="text-text-secondary text-sm font-semibold line-clamp-2">{job.company_name}</Text>
      </View>
      <View className="flex-col items-start gap-2">
        <Text className="text-text-primary text-lg font-bold">{job.title?.slice(0, 30) || "Not specified"}...</Text>
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-text-secondary font-normal">Job Type: </Text>
        <Text className="text-sm text-text-primary font-semibold capitalize">{job.job_type || "Not specified"}</Text>
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-text-secondary font-normal">Category: </Text>
        <Text className="text-sm text-text-primary font-semibold capitalize">{job.category || "Not specified"}</Text>
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-text-secondary font-normal">Location: </Text>
        <Text className="text-sm text-text-primary font-semibold capitalize">{job.candidate_required_location || "Worldwide"}</Text>
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-sm text-text-secondary font-normal">Salary: </Text>
        <Text className="text-sm text-text-primary font-semibold capitalize">{job.salary || "Not specified"}</Text>
      </View>
    </TouchableOpacity>
  );
}
