import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform } from 'react-native';

import { HomeScreen } from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { DirectoryScreen } from '../screens/DirectoryScreen';
import { GlobalConnectionScreen } from '../screens/GlobalConnectionScreen';
import { CustomHeader } from '../components/CustomHeader';
import { CustomDrawerContent } from '../components/CustomDrawerContent';

import { Colors, Typography } from '../theme';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Bottom Tabs Navigator (The core frequently used modules)
const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          let iconName: keyof typeof MaterialIcons.glyphMap = 'home';
          
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings';
          }

          return <MaterialIcons name={iconName} size={24} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textHint,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: Typography.fontFamilyMedium,
          fontSize: 11,
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

// Root Drawer Navigator
export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={({ route, navigation }) => ({
          header: () => {
            // Determine header title based on current screen
            let titleConfig = { greeting: '', name: '' };
            if (route.name === 'MainTabs') {
              // We could check state here for current tab, but for simplicity assuming Home is default
              titleConfig = { greeting: 'Welcome back,', name: 'Meghna' };
            } else if (route.name === 'UserDirectory') {
              titleConfig = { greeting: '', name: 'User Directory' };
            } else if (route.name === 'GlobalConnection') {
              titleConfig = { greeting: '', name: 'Global Connections' };
            }
            return <CustomHeader navigation={navigation} titleConfig={titleConfig} />;
          },
          drawerStyle: {
            width: 280,
            borderTopRightRadius: 16,
            borderBottomRightRadius: 16,
          },
        })}
      >
        <Drawer.Screen name="MainTabs" component={BottomTabs} />
        <Drawer.Screen name="UserDirectory" component={DirectoryScreen} />
        <Drawer.Screen name="GlobalConnection" component={GlobalConnectionScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};
