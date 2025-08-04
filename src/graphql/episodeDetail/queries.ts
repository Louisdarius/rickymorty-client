import { gql } from "@apollo/client";

export const GET_EPISODE_DETAILS = gql`
  query GetEpisodeDetails($id: ID!, $user_id: ID!) {
    episode(id: $id) {
      id
      name
      air_date
      episode_code
      favoritesCount
      favoritedByUser(user_id: $user_id)
      averageRating
      userRating(user_id: $user_id)
      comments {
        id
        user_id
        text
        created_at
      }
      episodeCharacters {
        id
        name
        status
        species
        gender
        image
      }
    }
  }
`;
