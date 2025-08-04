import React from "react";
import { TouchableOpacity, View, Text, Image } from "react-native";
import { CharacterCardProps } from "../../types/characterType";
import { styles } from "./styles";
import { getCharacterStatusColor } from "../../utils/GetStatusColor";

export default function CharacterCard({
  character,
  onPress,
}: CharacterCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.87}
    >
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>
        {character.name}
      </Text>
      <Text style={styles.details}>
        {character.status} · {character.species}
      </Text>
      {/* Standout: colored dot for status */}
      <View
        style={[
          styles.statusDot,
          { backgroundColor: getCharacterStatusColor(character.status) },
        ]}
      />
    </TouchableOpacity>
  );
}
