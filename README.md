# Meghna Bottom Navigation App (React Native)

This project is a React Native implementation of the Meghna app's bottom navigation and drawer navigation architecture. It demonstrates how to smoothly integrate a bottom tab bar with a side drawer to improve user experience, keeping frequently used actions accessible at the bottom and placing less frequent modules in the drawer.

## Architecture

This project strictly adheres to React Native concepts and uses the most popular and officially recommended libraries from the React Native ecosystem:

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Navigation**: [React Navigation](https://reactnavigation.org/)
  - `@react-navigation/bottom-tabs`: Native bottom tab bar for high-frequency modules.
  - `@react-navigation/drawer`: Side drawer menu for low-frequency modules and secondary navigation.
- **Styling**: React Native `StyleSheet` with centralized theming (`src/theme.ts`).
- **Icons**: `@expo/vector-icons` (Material Icons) matching the original design.
- **Typography**: Inter Font loaded via `@expo-google-fonts/inter`.

## Project Structure

- **`App.tsx`**: Entry point that loads fonts and initializes the safe area and root navigation.
- **`src/navigation/AppNavigator.tsx`**: The core navigation setup. It contains the `BottomTabs` navigator nested inside the Root `Drawer.Navigator`.
- **`src/components/CustomDrawerContent.tsx`**: A custom UI for the side drawer featuring the user's profile info and an expandable directory menu.
- **`src/components/CustomHeader.tsx`**: A universal header bar providing a hamburger button to open the drawer, dynamic screen titles, and a notification badge.
- **`src/screens/`**: Contains the individual screens for Home, Profile, Settings, User Directory, and Global Connection Directory.

## Key Features Implemented

1. **Hybrid Navigation System**: A perfect blend of Bottom Tabs (Home, Profile, Settings) and a side Drawer (Directories, Sign Out).
2. **Pixel-Perfect UI**: Uses flexbox layouts to mimic the HTML/CSS web prototype perfectly.
3. **Expandable Drawer Items**: The directory item in the drawer cleanly expands/collapses to reveal nested options.
4. **Native Animations**: Uses `react-native-reanimated` and `react-native-gesture-handler` for smooth, native drawer sliding animations.

## How to Run Locally

### Prerequisites
Make sure you have Node.js and `npm` installed.

1. **Navigate to the project folder:**
   ```bash
   cd demo/react-native-app
   ```

2. **Install dependencies:**
   *(If not already installed during setup)*
   ```bash
   npm install
   ```

3. **Start the Expo server:**
   ```bash
   npx expo start
   ```

4. **View the app:**
   - Press **`w`** in the terminal to view in a web browser.
   - Press **`a`** to open on an Android Emulator.
   - Press **`i`** to open on an iOS Simulator.
   - Scan the QR code using the **Expo Go** app on your physical mobile device.
