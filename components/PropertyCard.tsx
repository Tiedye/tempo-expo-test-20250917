import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";

interface PropertyCardProps {
  imageUrl?: string;
  price?: number;
  rating?: number;
  title?: string;
  location?: string;
  onPress?: () => void;
}

const PropertyCard = ({
  imageUrl = "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80",
  price = 120,
  rating = 4.8,
  title = "Cozy Apartment with View",
  location = "Downtown, City",
  onPress = () => console.log("Property card pressed"),
}: PropertyCardProps) => {
  return (
    <TouchableOpacity
      className="bg-white rounded-xl overflow-hidden w-[180px] h-[220px] shadow-sm mb-4"
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Property Image */}
      <Image
        source={{ uri: imageUrl }}
        className="w-full h-[120px]"
        contentFit="cover"
      />

      {/* Property Details */}
      <View className="p-2">
        <View className="flex-row justify-between items-center mb-1">
          <Text className="font-bold text-base">${price}/night</Text>
          <View className="flex-row items-center">
            <Star size={14} color="#FFB800" fill="#FFB800" />
            <Text className="ml-1 text-sm">{rating}</Text>
          </View>
        </View>

        <Text className="text-sm font-medium" numberOfLines={1}>
          {title}
        </Text>
        <Text className="text-xs text-gray-500" numberOfLines={1}>
          {location}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PropertyCard;
