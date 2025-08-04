import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  TextInput,
  Alert,
} from "react-native";
import { useQuery, useMutation } from "@apollo/client";
import { LocationDetailProps } from "../../types/locationType";
import { styles } from "./styles";
import { GET_LOCATION_DETAILS } from "../../graphql/locationDetails/queries";
import {
  ADD_FAVORITE,
  REMOVE_FAVORITE,
  RATE_LOCATION,
  ADD_COMMENT,
} from "../../graphql/locationDetails/mutations";

const USER_ID = "77cc0b41-2f86-4d01-938b-90a9cb316342";

export default function LocationDetailScreen({
  route,
  navigation,
}: LocationDetailProps) {
  const { id } = route.params;

  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [commentText, setCommentText] = useState("");

  const { loading, error, data, refetch } = useQuery(GET_LOCATION_DETAILS, {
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

  const [rateLocation, { loading: loadingRating }] = useMutation(
    RATE_LOCATION,
    {
      onCompleted: () => refetch(),
      onError: (err) =>
        Alert.alert("Error", "Failed to submit rating: " + err.message),
    }
  );

  const [addComment, { loading: loadingComment }] = useMutation(ADD_COMMENT, {
    onCompleted: () => {
      setCommentText("");
      refetch();
    },
    onError: (err) =>
      Alert.alert("Error", "Failed to add comment: " + err.message),
  });

  React.useEffect(() => {
    if (data?.location?.userRating != null) {
      setSelectedRating(data.location.userRating);
    }
  }, [data?.location?.userRating]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#52EDC8" />
      </View>
    );
  }

  if (error || !data?.location) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load location details.</Text>
      </View>
    );
  }

  const location = data.location;
  const isFavorited = location.favoritedByUser;

  const toggleFavorite = () => {
    if (loadingAddFav || loadingRemFav) return;
    if (isFavorited) {
      removeFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: location.id,
          entity_type: "location",
        },
      });
    } else {
      addFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: location.id,
          entity_type: "location",
        },
      });
    }
  };

  const handleSubmitRating = () => {
    if (!selectedRating) {
      Alert.alert("Please select a rating.");
      return;
    }
    rateLocation({
      variables: {
        user_id: USER_ID,
        location_id: location.id,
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
        entity_id: location.id,
        entity_type: "location",
        text: trimmed,
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 36 }}
    >
      <Text style={styles.title}>{location.name}</Text>
      <Text style={styles.subTitle}>{location.type ?? "Unknown type"}</Text>
      <Text style={styles.subTitle}>
        {location.dimension ?? "Unknown dimension"}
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
          {location.averageRating != null
            ? location.averageRating.toFixed(1)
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

      {/* Residents in Location */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Residents of this Location</Text>
        <FlatList
          data={location.locationResidents}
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
              No residents found
            </Text>
          }
        />
      </View>

      {/* Comments Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Comments</Text>
        {location.comments.length === 0 ? (
          <Text style={{ color: "#aaa", fontStyle: "italic" }}>
            No comments yet.
          </Text>
        ) : (
          <FlatList
            data={location.comments}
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
