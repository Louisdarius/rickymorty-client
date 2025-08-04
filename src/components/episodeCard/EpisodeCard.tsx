import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { EpisodeCardProps } from "../../types/episodeType";
import { styles } from "./styles";

export default function EpisodeCard({ episode, onPress }: EpisodeCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{episode.name}</Text>
      <Text style={styles.details}>
        {episode.episode_code ?? "Unknown"} -{" "}
        {episode.air_date ?? "No air date"}
      </Text>
    </TouchableOpacity>
  );
}
