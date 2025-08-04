import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./navigationType";

export type Location = {
  id: string;
  name: string;
  type?: string | null;
  dimension?: string | null;
};

export type LocationCardProps = {
  location: Location;
  onPress: () => void;
};

export type LocationDetailProps = NativeStackScreenProps<
  RootStackParamList,
  "LocationDetail"
>;

export type LocationsListProps = NativeStackScreenProps<
  RootStackParamList,
  "LocationsList"
>;
