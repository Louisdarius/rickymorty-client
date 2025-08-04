import React from "react";
import { View } from "react-native";
import { styles } from "./styles";

export default function SkeletonCard() {
  // Keeps UI smooth while loading!
  return (
    <View style={styles.skeleton}>
      <View style={styles.avatar} />
      <View style={styles.barShort} />
      <View style={styles.barLong} />
    </View>
  );
}
