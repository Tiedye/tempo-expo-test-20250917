import React, { useState } from "react";
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Image } from "expo-image";
import { MapPin, ZoomIn, ZoomOut } from "lucide-react-native";

interface Property {
  id: string;
  title: string;
  price: number;
  latitude: number;
  longitude: number;
  rating: number;
}

interface MapViewProps {
  properties?: Property[];
  onMarkerPress?: (property: Property) => void;
  initialRegion?: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
}

const MapView: React.FC<MapViewProps> = ({
  properties = [
    {
      id: "1",
      title: "Luxury Apartment",
      price: 120,
      latitude: 37.78825,
      longitude: -122.4324,
      rating: 4.8,
    },
    {
      id: "2",
      title: "Beach House",
      price: 200,
      latitude: 37.79825,
      longitude: -122.4224,
      rating: 4.9,
    },
    {
      id: "3",
      title: "Downtown Loft",
      price: 150,
      latitude: 37.77825,
      longitude: -122.4424,
      rating: 4.7,
    },
  ],
  onMarkerPress = () => {},
  initialRegion = {
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );

  const handleZoomIn = () => {
    setZoomLevel(Math.min(zoomLevel + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(Math.max(zoomLevel - 0.2, 0.5));
  };

  const handleMarkerPress = (property: Property) => {
    setSelectedProperty(property);
    onMarkerPress(property);
  };

  return (
    <View className="flex-1 bg-white">
      {/* Map placeholder - in a real app, this would be a real map component */}
      <View className="flex-1 bg-gray-200 relative">
        <Image
          source="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&q=80"
          className="w-full h-full absolute"
          contentFit="cover"
        />

        {/* Property markers */}
        {properties.map((property) => (
          <TouchableOpacity
            key={property.id}
            style={{
              position: "absolute",
              left: `${30 + (property.longitude + 122.45) * 100}%`,
              top: `${20 + (37.8 - property.latitude) * 100}%`,
              transform: [{ scale: zoomLevel }],
            }}
            onPress={() => handleMarkerPress(property)}
            className="items-center"
          >
            <View className="bg-white rounded-full px-2 py-1 shadow-md border border-gray-200">
              <Text className="font-bold">${property.price}</Text>
            </View>
            <MapPin size={24} color="#FF5A5F" fill="#FF5A5F" />
          </TouchableOpacity>
        ))}

        {/* Selected property info */}
        {selectedProperty && (
          <View className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-lg shadow-lg">
            <Text className="text-lg font-bold">{selectedProperty.title}</Text>
            <Text className="text-base">
              ${selectedProperty.price} per night
            </Text>
            <Text className="text-sm">★ {selectedProperty.rating}</Text>
          </View>
        )}

        {/* Zoom controls */}
        <View className="absolute top-4 right-4 bg-white rounded-lg shadow-md">
          <TouchableOpacity onPress={handleZoomIn} className="p-2">
            <ZoomIn size={24} color="#000" />
          </TouchableOpacity>
          <View className="h-px bg-gray-200" />
          <TouchableOpacity onPress={handleZoomOut} className="p-2">
            <ZoomOut size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default MapView;
