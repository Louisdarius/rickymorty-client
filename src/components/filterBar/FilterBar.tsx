import React from "react";
import { View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { FilterBarProps } from "../../types/utilityType";
import { styles } from "./styles";

export default function FilterBar({ filter, onChange }: FilterBarProps) {
  return (
    <View style={styles.bar}>
      <Picker
        selectedValue={filter.status}
        style={styles.picker}
        onValueChange={(val) => onChange({ ...filter, status: val })}
      >
        <Picker.Item label="All Status" value={undefined} />
        <Picker.Item label="Alive" value="Alive" />
        <Picker.Item label="Dead" value="Dead" />
        <Picker.Item label="unknown" value="unknown" />
      </Picker>
      <Picker
        selectedValue={filter.gender}
        style={styles.picker}
        onValueChange={(val) => onChange({ ...filter, gender: val })}
      >
        <Picker.Item label="All Gender" value={undefined} />
        <Picker.Item label="Male" value="Male" />
        <Picker.Item label="Female" value="Female" />
        <Picker.Item label="Genderless" value="Genderless" />
        <Picker.Item label="unknown" value="unknown" />
      </Picker>
      {/* Optionally add a species picker if you prefetch or supply options */}
    </View>
  );
}
