import { gql } from "@apollo/client";

export const GET_EPISODES = gql`
  query GetEpisodes($page: Int, $limit: Int, $search: String) {
    episodes(page: $page, limit: $limit, search: $search) {
      id
      name
      air_date
      episode_code
    }
  }
`;
