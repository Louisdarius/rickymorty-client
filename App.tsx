import React from "react";
import { ApolloProvider } from "@apollo/client";
import client from "./src/graphql/client";
import { NavigationContainer } from "@react-navigation/native";
import Navigation from "./src/navigation/Navigation"; // Adjust the path as necessary

export default function App() {
  return (
    <ApolloProvider client={client}>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
    </ApolloProvider>
  );
}
