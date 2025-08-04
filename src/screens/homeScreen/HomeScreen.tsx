import React, { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "react-native";
import {
  View,
  Text,
  TextInput,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useQuery } from "@apollo/client";
import CharacterCard from "../../components/characterCard/CharacterCard";
import FilterBar from "../../components/filterBar/FilterBar";
import SkeletonCard from "../../components/skeletonCard/SkeletonCard";
import { styles } from "./styles";
import { GET_CHARACTERS } from "../../graphql/home/queries";

const LIMIT = 10;

export default function HomeScreen({ navigation }: any) {
  // Local state
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<string | undefined>();
  const [species, setSpecies] = useState<string | undefined>();
  const [gender, setGender] = useState<string | undefined>();
  const [offset, setOffset] = useState(0);
  const [items, setItems] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Apollo query hook
  const { loading, data, fetchMore, refetch, networkStatus } = useQuery(
    GET_CHARACTERS,
    {
      variables: {
        search: searchQuery,
        status,
        species,
        gender,
        limit: LIMIT,
        offset: 0,
      },
      fetchPolicy: "cache-and-network",
      notifyOnNetworkStatusChange: true,
    }
  );

  // Update items state when initial data load or filters change
  useEffect(() => {
    if (data?.characters) {
      setItems(data.characters);
      setOffset(0);
      setHasMoreData(true); // Reset when filters change
    }
  }, [data]);

  // Proper Load More implementation: fetch next page and append
  const handleLoadMore = async () => {
    if (isLoadingMore || networkStatus === 3) return; // Avoid concurrent requests
    setIsLoadingMore(true);
    const newOffset = offset + LIMIT;
    try {
      // fetchMore returns a promise with new data
      const { data: moreData } = await fetchMore({
        variables: {
          search: searchQuery,
          status,
          species,
          gender,
          limit: LIMIT,
          offset: newOffset,
        },
      });

      if (moreData?.characters?.length) {
        setItems((prevItems) => [...prevItems, ...moreData.characters]);
        setOffset(newOffset);
        // If we got fewer items than requested, we've reached the end
        if (moreData.characters.length < LIMIT) {
          setHasMoreData(false);
        }
      } else {
        // No more data available
        setHasMoreData(false);
      }
    } catch (error) {
      // Optionally handle error (show toast/snackbar)
      console.error("Error fetching more characters:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  // Pull to refresh handler
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setOffset(0);
    refetch({
      search: searchQuery,
      status,
      species,
      gender,
      limit: LIMIT,
      offset: 0,
    }).finally(() => {
      setRefreshing(false);
    });
  }, [searchQuery, status, species, gender, refetch]);

  // Filter changes reset offset & refetch
  const onFilterChange = (filter: {
    status?: string;
    species?: string;
    gender?: string;
  }) => {
    setStatus(filter.status);
    setSpecies(filter.species);
    setGender(filter.gender);
    setOffset(0);
    refetch({ search: searchQuery, ...filter, limit: LIMIT, offset: 0 });
  };

  // Search input changes with debouncing
  const onSearch = useCallback(
    (text: string) => {
      setSearchText(text);

      // Clear the previous timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      // Set a new timeout to update the search query
      debounceTimeoutRef.current = setTimeout(() => {
        setSearchQuery(text);
        setOffset(0);
        refetch({
          search: text,
          status,
          species,
          gender,
          limit: LIMIT,
          offset: 0,
        });
      }, 500);
    },
    [status, species, gender, refetch]
  );

  const isLoadingInitial = loading && items.length === 0;

  // Debug logging
  console.log("Debug:", {
    networkStatus,
    loading,
    itemsLength: items.length,
    hasMoreData,
    offset,
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Rick & Morty Explorer</Text>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate("EpisodesList")}
        >
          <Text style={styles.navButtonText}>📺 Episodes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate("LocationsList")}
        >
          <Text style={styles.navButtonText}>🌍 Locations</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.search}
        placeholder="🔍 Search by name..."
        value={searchText}
        onChangeText={onSearch}
        placeholderTextColor="#aaa"
        clearButtonMode="while-editing"
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        blurOnSubmit={false}
      />
      <FilterBar
        filter={{ status, species, gender }}
        onChange={onFilterChange}
      />
      {isLoadingInitial ? (
        <View style={styles.grid}>
          {[...Array(6)].map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            numColumns={2}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CharacterCard
                character={item}
                onPress={() =>
                  navigation.navigate("Character", { id: item.id })
                }
              />
            )}
            style={styles.grid}
            contentContainerStyle={{ paddingBottom: 40 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor="#52EDC8"
              />
            }
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="none"
            ListFooterComponent={
              (networkStatus === 3 || isLoadingMore) && items.length > 0 ? (
                <ActivityIndicator
                  style={{ margin: 16 }}
                  size="large"
                  color="#52EDC8"
                />
              ) : hasMoreData && items.length > 0 ? (
                <TouchableOpacity
                  onPress={handleLoadMore}
                  style={styles.loadMore}
                >
                  <Text style={styles.loadMoreText}>Load More</Text>
                </TouchableOpacity>
              ) : null
            }
          />
          {items.length === 0 && !loading && (
            <Text style={styles.noResults}>No characters found.</Text>
          )}
        </>
      )}
    </SafeAreaView>
  );
}
