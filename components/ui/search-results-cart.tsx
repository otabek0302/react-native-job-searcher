import { JobData } from "@/lib/types";
import { checkImageURL, formatDate } from "@/lib/utils";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import SkillTag from "./skill-tag";

export default function SearchResultsCart({ job }: { job: JobData }) {
  const handleRoute = () => {
    router.push(`/job-details/${job.id}` as any);
  };

  return (
    <TouchableOpacity className="w-full p-4 rounded-xl shadow-md gap-2 border border-border bg-surface mb-3" onPress={handleRoute} activeOpacity={0.7}>
      {/* Header with Company Logo and Name */}
      <View className="flex-row items-center gap-3">
        <View className="relative w-16 h-16 border border-border rounded-2xl overflow-hidden">
          <Image source={{ uri: checkImageURL(job.company_logo || "") ? job.company_logo || "" : "https://t4.ftcdn.net/jpg/05/05/61/73/360_F_505617309_NN1CW7diNmGXJfMicpY9eXHKV4sqzO5H.jpg" }} resizeMode="cover" className="absolute top-0 left-0 w-full h-full" />
        </View>
        <View className="flex-1">
          <Text className="text-text-secondary text-sm font-semibold" numberOfLines={2}>
            {job.company_name || "Company not specified"}
          </Text>
          <Text className="text-xs text-text-secondary mt-1">Posted: {formatDate(job.publication_date || "")}</Text>
        </View>
      </View>

      {/* Job Title */}
      <View className="flex-col items-start gap-2">
        <Text className="text-text-primary text-2xl font-bold leading-tight" numberOfLines={2}>
          {job.title || "Job title not specified"}
        </Text>
      </View>

      {/* Job Details Grid */}
      <View className="flex-row justify-start flex-wrap gap-x-4">
        {/* Job Type */}
        <View className="flex-row items-center gap-2 py-2 rounded-lg">
          <Text className="text-sm text-text-secondary font-medium">Type:</Text>
          <Text className="text-sm text-primary font-semibold capitalize">{job.job_type?.replace("_", " ") || "Not specified"}</Text>
        </View>

        {/* Category */}
        <View className="flex-row items-center gap-2 py-2 rounded-lg">
          <Text className="text-sm text-text-secondary font-medium">Category:</Text>
          <Text className="text-sm text-primary font-semibold capitalize">{job.category || "Not specified"}</Text>
        </View>
      </View>

      <View className="flex-row justify-start flex-wrap gap-x-4">
        {/* Location */}
        <View className="flex-row items-center gap-2 py-2 rounded-lg">
          <Text className="text-sm text-text-secondary font-medium">Location:</Text>
          <Text className="text-sm text-primary font-semibold capitalize">{job.candidate_required_location || "Not specified"}</Text>
        </View>

        {/* Salary */}
        <View className="flex-row items-center gap-2 py-2 rounded-lg">
          <Text className="text-sm text-text-secondary font-medium">Salary:</Text>
          <Text className="text-sm text-primary font-semibold capitalize">{job.salary ? (job.salary.length > 30 ? `${job.salary.slice(0, 30)}...` : job.salary) : "Not specified"}</Text>
        </View>
      </View>

      {/* Skills Tags */}
      <View className="mt-4">
        <Text className="text-xs text-text-secondary uppercase tracking-wide mb-2">Skills</Text>
        <View className="flex-row flex-wrap gap-2">{job.tags && job.tags.length > 0 && job.tags.slice(0, 6).map((tag, index) => <SkillTag key={index} tag={tag} />)}</View>
      </View>

      {/* Action Button */}
      <View className="flex-row justify-end mt-2">
        <TouchableOpacity className="bg-primary px-4 py-2 rounded-lg" onPress={handleRoute}>
          <Text className="text-white text-sm font-semibold">View Details</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
