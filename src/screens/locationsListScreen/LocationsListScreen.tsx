import React, { useState, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  Text,
} from "react-native";
import { useQuery } from "@apollo/client";
import LocationCard from "../../components/locationCard/LocationCard";
import { LocationsListProps } from "../../types/locationType";
import { styles } from "./styles";
import { GET_LOCATIONS } from "../../graphql/locationsList/queries";

export default function LocationsListScreen({
  navigation,
}: LocationsListProps) {
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { loading, error, data } = useQuery(GET_LOCATIONS, {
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
      {/* Search Box - Always mounted */}
      <TextInput
        placeholder='Search Locations...'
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

      {/* Error Message */}
      {error && (
        <View style={styles.center}>
          <Text style={{ color: "red" }}>Failed to load locations.</Text>
        </View>
      )}

      {/* Loading Indicator or List */}
      {loading && (!data || !data.locations) ? (
        <View style={styles.center}>
          <ActivityIndicator size='large' color='#52EDC8' />
        </View>
      ) : (
        <FlatList
          data={data?.locations ?? []}
          keyExtractor={item => item.id}
          numColumns={2}
          renderItem={({ item }) => (
            <LocationCard
              location={item}
              onPress={() =>
                navigation.navigate("LocationDetail", { id: item.id })
              }
            />
          )}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps='handled'
          keyboardDismissMode='none'
          removeClippedSubviews={false}
          // ✅ Correct ListEmptyComponent — returns null when loading
          ListEmptyComponent={
            !loading ? (
              <View style={styles.center}>
                <Text>No locations found.</Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}
