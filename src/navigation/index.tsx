import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigationType";
import HomeScreen from "../screens/homeScreen/HomeScreen";
import CharacterDetailScreen from "../screens/characterDetailsScreen/CharacterDetailsScreen";
import EpisodesListScreen from "../screens/episodesListScreen/EpisodesListScreen";
import EpisodeDetailScreen from "../screens/episodeDetailScreen/EpisodeDetailScreen";
import LocationsListScreen from "../screens/locationsListScreen/LocationsListScreen";
import LocationDetailScreen from "../screens/locationDetailsScreen/LocationDetailsScreen";
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Navigation() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Character" component={CharacterDetailScreen} />
      <Stack.Screen
        name="EpisodesList"
        component={EpisodesListScreen}
        options={{ title: "Episodes" }}
      />
      <Stack.Screen
        name="EpisodeDetail"
        component={EpisodeDetailScreen}
        options={{ title: "Episode Detail" }}
      />
      <Stack.Screen
        name="LocationsList"
        component={LocationsListScreen}
        options={{ title: "Locations" }}
      />
      <Stack.Screen
        name="LocationDetail"
        component={LocationDetailScreen}
        options={{ title: "Location Detail" }}
      />
    </Stack.Navigator>
  );
}
