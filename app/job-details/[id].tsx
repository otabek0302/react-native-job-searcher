import SkillTag from "@/components/ui/skill-tag";
import { useTheme } from "@/contexts/theme-context";
import { useFetch } from "@/hook/useFetch";
import { JobData } from "@/lib/types";
import { checkImageURL, stripHtmlTags } from "@/lib/utils";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function JobDetails() {
  const { id } = useLocalSearchParams();
  const { theme } = useTheme();
  const { data: jobs, loading, error } = useFetch("https://remotive.com/api/remote-jobs", "", "", 0);
  const [job, setJob] = useState<JobData | null>(null);

  useEffect(() => {
    if (jobs && jobs.length > 0 && id) {
      const foundJob = jobs.find((job) => job.id.toString() === id);
      setJob(foundJob as JobData | null);
    }
  }, [jobs, id]);

  const handleApply = async () => {
    if (job?.url) {
      try {
        await Linking.openURL(job.url);
      } catch (error) {
        Alert.alert("Error", "Unable to open the job application link");
      }
    } else {
      Alert.alert("Error", "Job application link not available");
    }
  };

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

  if (!job) {
    return (
      <View className="flex-1 justify-center items-center px-4 bg-background">
        <Text className="text-text-primary text-lg text-center">Job not found</Text>
        <Text className="text-text-secondary text-center mt-2">The job you&apos;re looking for doesn&apos;t exist</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-background">
      {/* Header Section with Logo and Title */}
      <View className="bg-background p-6 pb-2">
        {/* Company Logo */}
        <View className="items-center mb-4">
          <View className="w-20 h-20 bg-background rounded-full shadow-sm border border-border items-center justify-center mb-4">
            <Image source={{ uri: checkImageURL(job.company_logo || "") ? job.company_logo || "" : "https://t4.ftcdn.net/jpg/05/05/61/73/360_F_505617309_NN1CW7diNmGXJfMicpY9eXHKV4sqzO5H.jpg" }} className="w-16 h-16 rounded-full" resizeMode="cover" />
          </View>
        </View>

        {/* Job Title */}
        <Text className="text-2xl font-bold text-text-primary text-center leading-tight mb-2">{job.title}</Text>

        {/* Company Name */}
        <Text className="text-lg text-text-secondary text-center mb-4">{job.company_name}</Text>
      </View>

      {/* Job Details Card */}
      <View className="mx-4 -mt-4 bg-background rounded-xl shadow-sm border border-border p-4">
        {/* Job Details Grid */}
        <View className="mt-4">
          <View className="flex-row justify-between gap-2 mb-4">
            <View className="flex-1">
              <Text className="text-xs text-text-secondary uppercase tracking-wide mb-1">Salary</Text>
              <View className="bg-surface rounded-[10px] px-4 py-2.5">
                <Text className="text-base font-semibold text-text-primary capitalize">{job.salary || "Not specified"}</Text>
              </View>
            </View>

            <View className="flex-1">
              <Text className="text-xs text-text-secondary uppercase tracking-wide mb-1">Location</Text>
              <View className="bg-surface rounded-[10px] px-4 py-2.5">
                <Text className="text-base font-semibold text-text-primary capitalize">{job.candidate_required_location || "Worldwide"}</Text>
              </View>
            </View>
          </View>

          <View className="flex-row justify-between gap-2 mb-4">
            <View className="flex-1">
              <Text className="text-xs text-text-secondary uppercase tracking-wide mb-1">Job Type</Text>
              <View className="bg-surface rounded-[10px] px-4 py-2">
                <Text className="text-base font-semibold text-text-primary capitalize ">{job.job_type || "Not specified"}</Text>
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-xs text-text-secondary uppercase tracking-wide mb-1">Posted</Text>
              <View className="bg-surface rounded-[10px] px-4 py-2">
                <Text className="text-base font-semibold text-text-primary capitalize">{new Date(job.publication_date || "").toLocaleDateString()}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Skills Tags */}
        <View className="mt-4">
          <Text className="text-xs text-text-secondary uppercase tracking-wide mb-2">Skills & Technologies</Text>
          <View className="flex-row flex-wrap gap-2">
            {job.tags && job.tags.length > 0 && job.tags.slice(0, 6).map((tag, index) => <SkillTag key={index} tag={tag} />)}
          </View>
        </View>
      </View>

      {/* Apply Button */}
      <View className="mx-4 mt-6 mb-4">
        <TouchableOpacity className="bg-primary rounded-2xl py-4 px-6 flex-row items-center justify-center" onPress={handleApply}>
          <Text className="text-white font-semibold text-lg mr-2">Apply for this position</Text>
          <Text className="text-white text-xl">→</Text>
        </TouchableOpacity>
      </View>

      {/* Job Description */}
      <View className="mx-4 mb-6">
        <View className="bg-background rounded-xl shadow-sm border border-border p-6">
          <Text className="text-lg font-semibold text-text-primary mb-4">Job Description</Text>
          <Text className="text-text-secondary leading-6 text-sm">{stripHtmlTags(job.description || "")}</Text>
        </View>
      </View>

      {/* Remotive Notice */}
      <View className="mx-4 mb-8">
        <View className={`${theme === 'dark' ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-xl p-4`}>
          <Text className={`${theme === 'dark' ? 'text-blue-300' : 'text-blue-800'} text-sm text-center`}>👋 Please mention that you come from Remotive when applying for this job.</Text>
        </View>
      </View>
    </ScrollView>
  );
}
