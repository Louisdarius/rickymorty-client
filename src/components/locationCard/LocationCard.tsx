import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { LocationCardProps } from "../../types/locationType";
import { styles } from "./styles";

export default function LocationCard({ location, onPress }: LocationCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {location.name}
        </Text>
        <Text style={styles.type} numberOfLines={1}>
          {location.type || "Unknown type"}
        </Text>
        <Text style={styles.dimension} numberOfLines={1}>
          {location.dimension || "Unknown dimension"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
