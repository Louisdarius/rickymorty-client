import { gql } from "@apollo/client";

export const GET_CHARACTER_DETAILS = gql`
  query GetCharacterDetails($id: ID!, $user_id: ID!) {
    character(id: $id) {
      id
      name
      status
      species
      gender
      origin_name
      location_name
      image
      favoritesCount
      favoritedByUser(user_id: $user_id)
      averageRating
      comments {
        id
        user_id
        text
        created_at
      }
    }
  }
`;
