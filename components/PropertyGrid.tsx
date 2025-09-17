import React from "react";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import PropertyCard from "./PropertyCard";

interface Property {
  id: string;
  image: string;
  price: number;
  rating: number;
  title: string;
  location: string;
  type: string;
}

interface PropertyGridProps {
  properties?: Property[];
  onPropertyPress?: (property: Property) => void;
  isLoading?: boolean;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties = [
    {
      id: "1",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      price: 120,
      rating: 4.8,
      title: "Modern Downtown Apartment",
      location: "New York, NY",
      type: "Entire apartment",
    },
    {
      id: "2",
      image:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      price: 250,
      rating: 4.9,
      title: "Luxury Beach House",
      location: "Miami, FL",
      type: "Entire house",
    },
    {
      id: "3",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      price: 95,
      rating: 4.7,
      title: "Cozy Studio in Historic District",
      location: "Boston, MA",
      type: "Studio",
    },
    {
      id: "4",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      price: 180,
      rating: 4.6,
      title: "Mountain View Cabin",
      location: "Denver, CO",
      type: "Cabin",
    },
    {
      id: "5",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      price: 320,
      rating: 5.0,
      title: "Waterfront Villa",
      location: "San Diego, CA",
      type: "Villa",
    },
    {
      id: "6",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      price: 150,
      rating: 4.5,
      title: "Charming Townhouse",
      location: "Chicago, IL",
      type: "Townhouse",
    },
  ],
  onPropertyPress = () => {},
  isLoading = false,
}) => {
  const screenWidth = Dimensions.get("window").width;
  const cardWidth = screenWidth / 2 - 16; // 2 cards per row with some margin

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-gray-500">Loading properties...</Text>
      </View>
    );
  }

  if (properties.length === 0) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-gray-500">No properties found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentContainerClassName="p-2"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row flex-wrap justify-between">
        {properties.map((property) => (
          <TouchableOpacity
            key={property.id}
            onPress={() => onPropertyPress(property)}
            className="mb-4"
            style={{ width: cardWidth }}
          >
            <PropertyCard
              image={property.image}
              price={property.price}
              rating={property.rating}
              title={property.title}
              location={property.location}
              type={property.type}
            />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default PropertyGrid;
