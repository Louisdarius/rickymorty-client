import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  TextInput,
  Alert,
} from "react-native";
import { useQuery, useMutation } from "@apollo/client";
import { CharacterProps, Comment, Character } from "../../types/characterType";
import { styles } from "./styles";
import { GET_CHARACTER_DETAILS } from "../../graphql/characterDetails/queries";
import {
  ADD_FAVORITE,
  REMOVE_FAVORITE,
  ADD_COMMENT,
  RATE_CHARACTER,
} from "../../graphql/characterDetails/mutations";

// Replace with real user id from auth when available
const USER_ID = "77cc0b41-2f86-4d01-938b-90a9cb316342";

export default function CharacterDetailScreen({
  route,
  navigation,
}: CharacterProps) {
  const { id } = route.params;

  const { loading, error, data, refetch } = useQuery(GET_CHARACTER_DETAILS, {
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

  const [addComment, { loading: loadingComment }] = useMutation(ADD_COMMENT, {
    onCompleted: () => {
      setCommentText("");
      refetch();
    },
    onError: (err) =>
      Alert.alert("Error", "Failed to add comment: " + err.message),
  });

  const [commentText, setCommentText] = useState("");

  const [selectedRating, setSelectedRating] = React.useState<number | null>(
    null
  );

  const [submitRating, { loading: submittingRating }] = useMutation(
    RATE_CHARACTER,
    {
      onCompleted: () => refetch(),
      onError: (err) =>
        Alert.alert("Error", "Failed to submit rating: " + err.message),
    }
  );

  // When data changes, update selected rating from user's current rating
  React.useEffect(() => {
    if (data?.character?.userRating != null) {
      setSelectedRating(data.character.userRating);
    }
  }, [data?.character?.userRating]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#52EDC8" />
      </View>
    );
  }

  if (error || !data?.character) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load character details.</Text>
      </View>
    );
  }

  const character: Character = data.character;
  const isFavorited = character.favoritedByUser;

  const handleToggleFavorite = () => {
    if (loadingAddFav || loadingRemFav) return;
    if (isFavorited) {
      removeFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: character.id,
          entity_type: "character",
        },
      });
    } else {
      addFavorite({
        variables: {
          user_id: USER_ID,
          entity_id: character.id,
          entity_type: "character",
        },
      });
    }
  };

  const handleAddComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) {
      Alert.alert("Validation", "Comment cannot be empty.");
      return;
    }
    addComment({
      variables: {
        user_id: USER_ID,
        entity_id: character.id,
        entity_type: "character",
        text: trimmed,
      },
    });
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.comment}>
      <Text style={styles.commentUser}>User: {item.user_id}</Text>
      <Text style={styles.commentText}>{item.text}</Text>
      <Text style={styles.commentDate}>
        {new Date(Number(item.created_at)).toLocaleString()}
      </Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 36 }}
    >
      {character.image ? (
        <Image source={{ uri: character.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={{ color: "#aaa" }}>No Image</Text>
        </View>
      )}

      {/* Top info & favorite */}
      <View style={styles.headerRow}>
        <Text style={styles.name}>{character.name}</Text>
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isFavorited ? styles.favorited : styles.notFavorited,
          ]}
          onPress={handleToggleFavorite}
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
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Status:</Text>
        <Text style={styles.value}>{character.status}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Species:</Text>
        <Text style={styles.value}>{character.species}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Gender:</Text>
        <Text style={styles.value}>{character.gender}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Origin:</Text>
        <Text style={styles.value}>{character.origin_name ?? "Unknown"}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Location:</Text>
        <Text style={styles.value}>{character.location_name ?? "Unknown"}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Average Rating:</Text>
        <Text style={styles.value}>
          {character.averageRating != null
            ? character.averageRating.toFixed(1)
            : "No ratings yet"}
        </Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Favorited By:</Text>
        <Text style={styles.value}>{character.favoritesCount}</Text>
      </View>

      {/* Comments Section */}
      <View
        style={[styles.infoBlock, { flexDirection: "column", marginTop: 20 }]}
      >
        <Text style={[styles.label, { fontSize: 20, marginBottom: 8 }]}>
          Comments
        </Text>
        {character.comments.length === 0 ? (
          <Text style={{ color: "#aaa", fontStyle: "italic" }}>
            No comments yet.
          </Text>
        ) : (
          <FlatList
            data={character.comments}
            keyExtractor={(item) => item.id}
            renderItem={renderComment}
            scrollEnabled={false}
            ListFooterComponent={<View style={{ height: 8 }} />}
          />
        )}

        {/* Add comment */}
        <View style={{ marginVertical: 14 }}>
          <Text style={{ color: "#52EDC8", fontWeight: "bold", fontSize: 16 }}>
            Add a comment
          </Text>
          <TextInput
            style={styles.input}
            value={commentText}
            onChangeText={setCommentText}
            placeholder="Write your comment…"
            placeholderTextColor="#888"
            multiline
          />
          <TouchableOpacity
            style={styles.commentButton}
            onPress={handleAddComment}
            disabled={loadingComment || !commentText.trim()}
          >
            <Text style={styles.commentButtonText}>
              {loadingComment ? "Adding..." : "Submit"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Rating session */}
      <View style={{ marginTop: 22, marginBottom: 10 }}>
        <Text style={{ color: "#52EDC8", fontWeight: "bold", fontSize: 16 }}>
          Your Rating
        </Text>
        <View style={{ flexDirection: "row", marginVertical: 10 }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setSelectedRating(star)}
              disabled={submittingRating}
              style={{ marginHorizontal: 4 }}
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
          onPress={() => {
            if (!selectedRating) {
              Alert.alert("Please select a rating.");
              return;
            }
            submitRating({
              variables: {
                user_id: USER_ID,
                character_id: character.id,
                rating: selectedRating,
              },
            });
          }}
          disabled={submittingRating || !selectedRating}
          style={{
            backgroundColor: "#52EDC8",
            borderRadius: 40,
            padding: 10,
            alignItems: "center",
            marginTop: 6,
          }}
        >
          <Text style={{ color: "#23272F", fontWeight: "bold", fontSize: 16 }}>
            {submittingRating ? "Submitting..." : "Submit Rating"}
          </Text>
        </TouchableOpacity>
        {/* ... */}
      </View>
    </ScrollView>
  );
}
