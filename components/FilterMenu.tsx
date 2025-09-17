import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Slider } from "expo-atlas";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react-native";
import { BlurView } from "expo-blur";

type FilterOption = {
  id: string;
  label: string;
  selected: boolean;
};

type FilterMenuProps = {
  isOpen?: boolean;
  onClose?: () => void;
  onApply?: (filters: {
    priceRange: [number, number];
    propertyTypes: string[];
    amenities: string[];
    dates: { startDate: string | null; endDate: string | null };
  }) => void;
};

const FilterMenu = ({
  isOpen = true,
  onClose = () => {},
  onApply = () => {},
}: FilterMenuProps) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 500]);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "price",
  );
  const [selectedDates, setSelectedDates] = useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });

  const [propertyTypes, setPropertyTypes] = useState<FilterOption[]>([
    { id: "house", label: "House", selected: false },
    { id: "apartment", label: "Apartment", selected: false },
    { id: "guesthouse", label: "Guesthouse", selected: false },
    { id: "hotel", label: "Hotel", selected: false },
    { id: "cabin", label: "Cabin", selected: false },
  ]);

  const [amenities, setAmenities] = useState<FilterOption[]>([
    { id: "wifi", label: "Wifi", selected: false },
    { id: "kitchen", label: "Kitchen", selected: false },
    { id: "ac", label: "Air conditioning", selected: false },
    { id: "washer", label: "Washer", selected: false },
    { id: "pool", label: "Pool", selected: false },
    { id: "parking", label: "Free parking", selected: false },
  ]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const toggleOption = (
    id: string,
    optionType: "propertyTypes" | "amenities",
  ) => {
    if (optionType === "propertyTypes") {
      setPropertyTypes(
        propertyTypes.map((type) =>
          type.id === id ? { ...type, selected: !type.selected } : type,
        ),
      );
    } else {
      setAmenities(
        amenities.map((amenity) =>
          amenity.id === id
            ? { ...amenity, selected: !amenity.selected }
            : amenity,
        ),
      );
    }
  };

  const handleApply = () => {
    onApply({
      priceRange,
      propertyTypes: propertyTypes
        .filter((type) => type.selected)
        .map((type) => type.id),
      amenities: amenities
        .filter((amenity) => amenity.selected)
        .map((amenity) => amenity.id),
      dates: selectedDates,
    });
    onClose();
  };

  // Mock function to simulate date selection
  const selectDate = (type: "start" | "end") => {
    // In a real app, this would open a date picker
    const today = new Date();
    if (type === "start") {
      setSelectedDates({
        ...selectedDates,
        startDate: today.toISOString().split("T")[0],
      });
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(today.getDate() + 1);
      setSelectedDates({
        ...selectedDates,
        endDate: tomorrow.toISOString().split("T")[0],
      });
    }
  };

  if (!isOpen) return null;

  return (
    <View className="absolute inset-0 z-50 bg-black/50">
      <BlurView intensity={10} className="flex-1">
        <View className="bg-white rounded-t-3xl absolute bottom-0 left-0 right-0 h-[500px]">
          <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#000" />
            </TouchableOpacity>
            <Text className="text-lg font-bold">Filters</Text>
            <TouchableOpacity>
              <Text className="text-gray-500">Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 p-4">
            {/* Date Selection */}
            <TouchableOpacity
              className="mb-4"
              onPress={() => toggleSection("dates")}
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold">Dates</Text>
                {expandedSection === "dates" ? (
                  <ChevronUp size={20} color="#000" />
                ) : (
                  <ChevronDown size={20} color="#000" />
                )}
              </View>
            </TouchableOpacity>

            {expandedSection === "dates" && (
              <View className="mb-6 bg-gray-50 p-4 rounded-lg">
                <View className="flex-row justify-between mb-4">
                  <TouchableOpacity
                    className="flex-1 mr-2 p-3 border border-gray-300 rounded-lg flex-row items-center"
                    onPress={() => selectDate("start")}
                  >
                    <Calendar size={18} color="#000" />
                    <Text className="ml-2">
                      {selectedDates.startDate || "Check in"}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-1 ml-2 p-3 border border-gray-300 rounded-lg flex-row items-center"
                    onPress={() => selectDate("end")}
                  >
                    <Calendar size={18} color="#000" />
                    <Text className="ml-2">
                      {selectedDates.endDate || "Check out"}
                    </Text>
                  </TouchableOpacity>
                </View>
                <Text className="text-sm text-gray-500">
                  Select dates to see exact pricing
                </Text>
              </View>
            )}

            {/* Price Range */}
            <TouchableOpacity
              className="mb-4"
              onPress={() => toggleSection("price")}
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold">Price range</Text>
                {expandedSection === "price" ? (
                  <ChevronUp size={20} color="#000" />
                ) : (
                  <ChevronDown size={20} color="#000" />
                )}
              </View>
            </TouchableOpacity>

            {expandedSection === "price" && (
              <View className="mb-6 bg-gray-50 p-4 rounded-lg">
                <Slider
                  minimumValue={0}
                  maximumValue={1000}
                  step={10}
                  value={priceRange}
                  onValueChange={(values) =>
                    setPriceRange(values as [number, number])
                  }
                  minimumTrackTintColor="#FF5A5F"
                  maximumTrackTintColor="#D1D5DB"
                />
                <View className="flex-row justify-between mt-4">
                  <View className="p-3 border border-gray-300 rounded-lg">
                    <Text className="text-gray-500 text-xs">Min price</Text>
                    <Text className="font-semibold">${priceRange[0]}</Text>
                  </View>
                  <View className="p-3 border border-gray-300 rounded-lg">
                    <Text className="text-gray-500 text-xs">Max price</Text>
                    <Text className="font-semibold">${priceRange[1]}</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Property Types */}
            <TouchableOpacity
              className="mb-4"
              onPress={() => toggleSection("propertyTypes")}
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold">Property type</Text>
                {expandedSection === "propertyTypes" ? (
                  <ChevronUp size={20} color="#000" />
                ) : (
                  <ChevronDown size={20} color="#000" />
                )}
              </View>
            </TouchableOpacity>

            {expandedSection === "propertyTypes" && (
              <View className="mb-6 bg-gray-50 p-4 rounded-lg">
                <View className="flex-row flex-wrap">
                  {propertyTypes.map((type) => (
                    <TouchableOpacity
                      key={type.id}
                      className={`mr-2 mb-2 px-4 py-2 rounded-full ${type.selected ? "bg-black" : "bg-white border border-gray-300"}`}
                      onPress={() => toggleOption(type.id, "propertyTypes")}
                    >
                      <Text
                        className={type.selected ? "text-white" : "text-black"}
                      >
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Amenities */}
            <TouchableOpacity
              className="mb-4"
              onPress={() => toggleSection("amenities")}
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold">Amenities</Text>
                {expandedSection === "amenities" ? (
                  <ChevronUp size={20} color="#000" />
                ) : (
                  <ChevronDown size={20} color="#000" />
                )}
              </View>
            </TouchableOpacity>

            {expandedSection === "amenities" && (
              <View className="mb-6 bg-gray-50 p-4 rounded-lg">
                {amenities.map((amenity) => (
                  <TouchableOpacity
                    key={amenity.id}
                    className="flex-row items-center py-3 border-b border-gray-200 last:border-b-0"
                    onPress={() => toggleOption(amenity.id, "amenities")}
                  >
                    <Text className="flex-1">{amenity.label}</Text>
                    <View
                      className={`w-6 h-6 rounded-md border border-gray-300 items-center justify-center ${amenity.selected ? "bg-black border-black" : "bg-white"}`}
                    >
                      {amenity.selected && <Check size={16} color="#fff" />}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>

          <View className="p-4 border-t border-gray-200">
            <TouchableOpacity
              className="bg-[#FF5A5F] py-3 rounded-lg items-center"
              onPress={handleApply}
            >
              <Text className="text-white font-semibold text-lg">
                Show results
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </View>
  );
};

export default FilterMenu;
