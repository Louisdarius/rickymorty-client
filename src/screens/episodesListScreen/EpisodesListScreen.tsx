import React, { useState, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  Text,
} from "react-native";
import { useQuery } from "@apollo/client";
import EpisodeCard from "../../components/episodeCard/EpisodeCard";
import { EpisodesListProps } from "../../types/episodeType";
import { styles } from "./styles";
import { GET_EPISODES } from "../../graphql/episodesList/queries";

export default function EpisodesListScreen({ navigation }: EpisodesListProps) {
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { loading, error, data } = useQuery(GET_EPISODES, {
    variables: { page: 1, limit: 20, search: searchQuery.trim() || undefined },
    fetchPolicy: "cache-and-network",
  });

  const onSearchChange = useCallback((text: string) => {
    setSearchText(text);

    // Clear previous timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Debounce update to search query
    debounceTimeoutRef.current = setTimeout(() => {
      setSearchQuery(text);
    }, 500);
  }, []);

  return (
    <View style={styles.container}>
      {/* Search Bar - Always mounted */}
      <TextInput
        placeholder='Search Episodes...'
        value={searchText}
        onChangeText={onSearchChange}
        style={styles.searchBox}
        placeholderTextColor='#888'
        autoCorrect={false}
        autoCapitalize='none'
        returnKeyType='search'
        blurOnSubmit={false}
        clearButtonMode='while-editing'
        keyboardType='default'
        textContentType='none'
      />

      {/* Error State */}
      {error && (
        <View style={styles.center}>
          <Text style={{ color: "red" }}>Failed to load episodes.</Text>
        </View>
      )}

      {/* Loading State (first load) */}
      {loading && (!data || !data.episodes) ? (
        <View style={styles.center}>
          <ActivityIndicator size='large' color='#52EDC8' />
        </View>
      ) : (
        <FlatList
          data={data?.episodes ?? []}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <EpisodeCard
              episode={item}
              onPress={() =>
                navigation.navigate("EpisodeDetail", { id: item.id })
              }
            />
          )}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps='handled'
          keyboardDismissMode='none'
          removeClippedSubviews={false}
          // ✅ Fixed: Don't pass `false`, return null when loading
          ListEmptyComponent={
            !loading ? (
              <View style={styles.center}>
                <Text>No episodes found.</Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}
