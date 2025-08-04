# Rick & Morty App

This is a React Native application built with Expo that displays characters, episodes, and locations from the Rick & Morty universe. It uses GraphQL for data fetching and supports features like favoriting, rating, and commenting on entities.

---

## Features

- **Browse** characters, episodes, and locations
- **Search** and filter results
- **View detailed information** for each entity
- **Favorite, rate, and comment** on characters, episodes, and locations
- **Responsive UI** with skeleton loading cards

---

## Technologies

- **React Native (Expo)**
- **TypeScript**
- **Apollo Client (GraphQL)**
- **React Navigation**

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) & npm
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- A running GraphQL backend (see `client.ts` for URI configuration)

### Installation

1. **Clone the repository:**
   git clone <repo-url>
   cd rickymorty-app

2. **Install dependencies:**
   npm install
   or
   yarn install

3. **Start the development server:**
   npm start
   or

expo start
or

yarn start

4. **Open the app** in Expo Go or your emulator.

---

## Project Structure

...
├── App.tsx # App entry point
├── components/ # Reusable UI components
├── screens/ # App screens
├── navigation/ # Navigation setup
├── graphql/ # GraphQL queries and mutations
├── types/ # TypeScript types
├── utils/ # Utility functions
...

---

## Configuration

- Update the **GraphQL server URI** in `client.ts` as needed.

---

## License

MIT
