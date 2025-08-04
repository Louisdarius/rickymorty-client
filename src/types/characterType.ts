import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { GestureResponderEvent } from "react-native";
import { RootStackParamList } from "./navigationType";

export type CharacterCardProps = {
  character: Character;
  onPress: (event: GestureResponderEvent) => void;
};

export type Comment = {
  id: string;
  user_id: string;
  text: string;
  created_at: string;
};

export type Character = {
  id: string;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin_name?: string | null;
  location_name?: string | null;
  image?: string;
  favoritesCount: number;
  favoritedByUser: boolean;
  averageRating?: number | null;
  comments: Comment[];
};

export type CharacterProps = NativeStackScreenProps<
  RootStackParamList,
  "Character"
>;
