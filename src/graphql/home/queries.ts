import { gql } from "@apollo/client";

export const GET_CHARACTERS = gql`
  query GetCharacters(
    $search: String
    $status: String
    $species: String
    $gender: String
    $limit: Int
    $offset: Int
  ) {
    characters(
      status: $status
      species: $species
      gender: $gender
      nameContains: $search
      limit: $limit
      offset: $offset
    ) {
      id
      name
      status
      species
      gender
      image
    }
  }
`;
