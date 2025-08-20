import Footer from "@/components/layout/footer";
import CategoryJobs from "@/components/sections/category-jobs";
import NearbyJobs from "@/components/sections/nearby-jobs";
import PopularJobs from "@/components/sections/popular-jobs";
import SearchJobs from "@/components/sections/search-jobs";
import SearchResultsJobs from "@/components/sections/search-results-jobs";
import { useSearch } from "@/contexts/search-context";
import { ScrollView, View } from "react-native";

export default function Home() {  
  const {hasActiveFilters} = useSearch();
  return (
    <View className="w-full h-full bg-background">
        <SearchJobs />
        {
          hasActiveFilters ? (
            <SearchResultsJobs />
          ) : (
            <ScrollView  className="flex-1 bg-background mb-10">
                <PopularJobs />
                <NearbyJobs />
                <CategoryJobs />
                <Footer />
            </ScrollView>
          )
        }
       
    </View>
  );
}
