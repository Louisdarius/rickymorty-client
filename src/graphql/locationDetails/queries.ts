import { gql } from "@apollo/client";

export const GET_LOCATION_DETAILS = gql`
  query GetLocationDetails($id: ID!, $user_id: ID!) {
    location(id: $id) {
      id
      name
      type
      dimension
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
      locationResidents {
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
