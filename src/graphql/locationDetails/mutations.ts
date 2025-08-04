import { gql } from "@apollo/client";

export const ADD_FAVORITE = gql`
  mutation AddFavorite(
    $user_id: ID!
    $entity_id: ID!
    $entity_type: EntityType!
  ) {
    addFavorite(
      user_id: $user_id
      entity_id: $entity_id
      entity_type: $entity_type
    ) {
      id
    }
  }
`;

export const REMOVE_FAVORITE = gql`
  mutation RemoveFavorite(
    $user_id: ID!
    $entity_id: ID!
    $entity_type: EntityType!
  ) {
    removeFavorite(
      user_id: $user_id
      entity_id: $entity_id
      entity_type: $entity_type
    )
  }
`;

export const RATE_LOCATION = gql`
  mutation RateLocation($user_id: ID!, $location_id: ID!, $rating: Int!) {
    rateLocation(user_id: $user_id, location_id: $location_id, rating: $rating)
  }
`;

export const ADD_COMMENT = gql`
  mutation AddComment(
    $user_id: ID!
    $entity_id: ID!
    $entity_type: EntityType!
    $text: String!
  ) {
    addComment(
      user_id: $user_id
      entity_id: $entity_id
      entity_type: $entity_type
      text: $text
    ) {
      id
      user_id
      text
      created_at
    }
  }
`;
