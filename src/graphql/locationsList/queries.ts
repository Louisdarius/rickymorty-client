import { gql } from "@apollo/client";

export const GET_LOCATIONS = gql`
  query GetLocations($page: Int, $limit: Int, $search: String) {
    locations(page: $page, limit: $limit, search: $search) {
      id
      name
      type
      dimension
    }
  }
`;
