import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from "react-native";
import { useQuery, useMutation } from "@apollo/client";
import { EpisodeDetailProps } from "../../types/episodeType";
import { styles } from "./styles";
import { GET_EPISODE_DETAILS } from "../../graphql/episodeDetail/queries";
import {
  ADD_FAVORITE,
  REMOVE_FAVORITE,
  RATE_EPISODE,
  ADD_COMMENT,
} from "../../graphql/episodeDetail/mutations";

const USER_ID = "77cc0b41-2f86-4d01-938b-90a9cb316342";

export default function EpisodeDetailScreen({
  route,
  navigation,
}: EpisodeDetailProps) {
  const { id } = route.params;

  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [commentText, setCommentText] = useState("");

  const { loading, error, data, refetch } = useQuery(GET_EPISODE_DETAILS, {
    variables: { id, user_id: USER_ID },
    fetchPolicy: "cache-and-network",
  });

  const [addFavorite, { loading: loadingAddFav }] = useMutation(ADD_FAVORITE, {
    onCompleted: () => refetch(),
    onError: (err) =>
      Alert.alert("Error", "Failed to add favorite: " + err.message),
  });

  const [removeFavorite, { loading: loadingRemFav }] = useMutation(
    REMOVE_FAVORITE,
    {
      onCompleted: () => refetch(),
      onError: (err) =>
        Alert.alert("Error", "Failed to remove favorite: " + err.message),
    }
  );

  const [rateEpisode, { loading: loadingRating }] = useMutation(RATE_EPISODE, {
    onCompleted: () => refetch(),
    onError: (err) =>
      Alert.alert("Error", "Failed to submit rating: " + err.message),
  });

  const [addComment, { loading: loadingComment }] = useMutation(ADD_COMMENT, {
    onCompleted: () => {
      setCommentText("");
      refetch();
    },
    onError: (err) =>
      Alert.alert("Error", "Failed to add comment: " + err.message),
  });

  useEffect(() => {
    if (data?.episode?.userRating != null) {
      setSelectedRating(data.episode.userRating);
    }
  }, [data?.episode?.userRating]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#52EDC8" }}>Loading...</Text>
      </View>
    );
  }

  if (error || !data?.episode) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>Failed to load episode details.</Text>
      </View>
    );
  }

  const episode = data.episode;
  const isFavorited = episode.favoritedByUser;

  const toggleFavorite = () => {
    if (loadingAddFav || loadingRemFav) return;
    if (isFavorited) {
      removeFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: episode.id,
          entity_type: "episode",
        },
      });
    } else {
      addFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: episode.id,
          entity_type: "episode",
        },
      });
    }
  };

  const handleSubmitRating = () => {
    if (!selectedRating) {
      Alert.alert("Please select a rating.");
      return;
    }
    rateEpisode({
      variables: {
        user_id: USER_ID,
        episode_id: episode.id,
        rating: selectedRating,
      },
    });
  };

  const handleAddComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) {
      Alert.alert("Comment cannot be empty.");
      return;
    }
    addComment({
      variables: {
        user_id: USER_ID,
        entity_id: episode.id,
        entity_type: "episode",
        text: trimmed,
      },
    });
  };

  if (!route.params?.id) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>Missing episode ID</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 36 }}
    >
      <Text style={styles.title}>{episode.name}</Text>
      <Text style={styles.subTitle}>
        {episode.episode_code ?? "Unknown episode"}
      </Text>
      <Text style={styles.subTitle}>
        {episode.air_date ?? "Unknown air date"}
      </Text>

      {/* Favorite Button */}
      <TouchableOpacity
        style={[
          styles.favoriteButton,
          isFavorited ? styles.favorited : styles.notFavorited,
        ]}
        onPress={toggleFavorite}
        disabled={loadingAddFav || loadingRemFav}
      >
        <Text style={styles.favoriteButtonText}>
          {loadingAddFav || loadingRemFav
            ? "..."
            : isFavorited
            ? "★ Favorited"
            : "☆ Add Favorite"}
        </Text>
      </TouchableOpacity>

      {/* Average Rating */}
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Average Rating:</Text>
        <Text style={styles.value}>
          {episode.averageRating != null
            ? episode.averageRating.toFixed(1)
            : "No ratings yet"}
        </Text>
      </View>

      {/* Your Rating */}
      <View style={{ marginTop: 16, marginBottom: 12 }}>
        <Text style={{ color: "#52EDC8", fontWeight: "bold", fontSize: 16 }}>
          Your Rating
        </Text>
        <View style={{ flexDirection: "row", marginVertical: 8 }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setSelectedRating(star)}
              disabled={loadingRating}
              style={{ marginHorizontal: 6 }}
            >
              <Text
                style={{
                  fontSize: 32,
                  color: (selectedRating ?? 0) >= star ? "#FFD700" : "#888",
                }}
              >
                ★
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          onPress={handleSubmitRating}
          disabled={loadingRating || !selectedRating}
          style={styles.submitButton}
        >
          <Text style={styles.submitButtonText}>
            {loadingRating ? "Submitting..." : "Submit Rating"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Characters in Episode */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Characters in this Episode</Text>
        <FlatList
          data={episode.episodeCharacters}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Character", { id: item.id })}
            >
              <Text style={styles.characterItem}>{item.name}</Text>
            </TouchableOpacity>
          )}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          ListEmptyComponent={
            <Text style={{ color: "#666", fontStyle: "italic" }}>
              No characters found
            </Text>
          }
        />
      </View>

      {/* Comments Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Comments</Text>
        {episode.comments.length === 0 ? (
          <Text style={{ color: "#aaa", fontStyle: "italic" }}>
            No comments yet.
          </Text>
        ) : (
          <FlatList
            data={episode.comments}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.commentBox}>
                <Text style={styles.commentUser}>User: {item.user_id}</Text>
                <Text style={styles.commentText}>{item.text}</Text>
                <Text style={styles.commentDate}>
                  {new Date(Number(item.created_at)).toLocaleString()}
                </Text>
              </View>
            )}
            scrollEnabled={false}
          />
        )}

        {/* Add comment input */}
        <View style={{ marginTop: 12 }}>
          <Text style={styles.addCommentTitle}>Add a comment</Text>
          <TextInput
            placeholder="Write your comment here..."
            placeholderTextColor="#888"
            style={styles.commentInput}
            multiline
            value={commentText}
            onChangeText={setCommentText}
          />
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleAddComment}
            disabled={loadingComment || !commentText.trim()}
          >
            <Text style={styles.submitButtonText}>
              {loadingComment ? "Adding..." : "Submit Comment"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
