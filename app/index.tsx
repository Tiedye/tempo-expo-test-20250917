import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import {
  Search,
  MapPin,
  Heart,
  Home,
  Bookmark,
  Briefcase,
  User,
} from "lucide-react-native";
import PropertyGrid from "../components/PropertyGrid";
import MapView from "../components/MapView";
import FilterMenu from "../components/FilterMenu";

export default function HomeScreen() {
  const [showMap, setShowMap] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const toggleView = () => {
    setShowMap(!showMap);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Header with search bar */}
      <View className="px-4 pt-2 pb-4 border-b border-gray-200">
        <TouchableOpacity
          className="flex-row items-center p-3 bg-gray-100 rounded-full"
          onPress={toggleFilters}
        >
          <Search size={20} color="#000" />
          <View className="ml-2 flex-1">
            <Text className="text-sm font-medium">Where to?</Text>
            <Text className="text-xs text-gray-500">
              Anywhere · Any week · Add guests
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Category filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="py-4 border-b border-gray-200"
      >
        {[
          "Amazing views",
          "Beachfront",
          "Cabins",
          "Tiny homes",
          "Design",
          "Countryside",
          "Mansions",
          "Luxe",
        ].map((category, index) => (
          <TouchableOpacity key={index} className="px-4 items-center">
            <View className="w-12 h-12 rounded-full bg-gray-200 items-center justify-center mb-1">
              <Text className="text-xs">🏠</Text>
            </View>
            <Text className="text-xs">{category}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Toggle between list and map view */}
      <View className="items-center py-2">
        <TouchableOpacity
          className="flex-row items-center bg-gray-900 rounded-full px-4 py-2"
          onPress={toggleView}
        >
          <Text className="text-white text-sm font-medium mr-2">
            {showMap ? "Show list" : "Show map"}
          </Text>
          {showMap ? null : <MapPin size={16} color="#fff" />}
        </TouchableOpacity>
      </View>

      {/* Main content - Property Grid or Map */}
      <View className="flex-1">{showMap ? <MapView /> : <PropertyGrid />}</View>

      {/* Filter menu overlay */}
      {showFilters && (
        <View className="absolute inset-0 bg-black bg-opacity-50">
          <TouchableOpacity
            className="flex-1"
            onPress={toggleFilters}
            activeOpacity={1}
          >
            <FilterMenu onClose={toggleFilters} />
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom navigation */}
      <View className="flex-row justify-around items-center py-3 border-t border-gray-200 bg-white">
        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("home")}
        >
          <Home
            size={24}
            color={activeTab === "home" ? "#FF5A5F" : "#717171"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "home" ? "text-[#FF5A5F] font-medium" : "text-gray-500"}`}
          >
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("saved")}
        >
          <Heart
            size={24}
            color={activeTab === "saved" ? "#FF5A5F" : "#717171"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "saved" ? "text-[#FF5A5F] font-medium" : "text-gray-500"}`}
          >
            Saved
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("trips")}
        >
          <Briefcase
            size={24}
            color={activeTab === "trips" ? "#FF5A5F" : "#717171"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "trips" ? "text-[#FF5A5F] font-medium" : "text-gray-500"}`}
          >
            Trips
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("profile")}
        >
          <User
            size={24}
            color={activeTab === "profile" ? "#FF5A5F" : "#717171"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "profile" ? "text-[#FF5A5F] font-medium" : "text-gray-500"}`}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
