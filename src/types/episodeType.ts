import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./navigationType";

export type EpisodeCardProps = {
  episode: {
    id: string;
    name: string;
    air_date?: string | null;
    episode_code?: string | null;
  };
  onPress: () => void;
};

export type EpisodeDetailProps = NativeStackScreenProps<
  RootStackParamList,
  "EpisodeDetail"
>;

export type EpisodesListProps = NativeStackScreenProps<
  RootStackParamList,
  "EpisodesList"
>;
