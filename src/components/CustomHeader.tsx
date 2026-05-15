import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { Colors, Typography, Spacing } from '../theme';

interface CustomHeaderProps {
  navigation: DrawerNavigationProp<any>;
  titleConfig: {
    greeting: string;
    name: string;
  };
}

export const CustomHeader = ({ navigation, titleConfig }: CustomHeaderProps) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.hamburgerBtn} 
        onPress={() => navigation.openDrawer()}
      >
        <MaterialIcons name="menu" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>
      
      <View style={styles.headerTextContainer}>
        {titleConfig.greeting ? (
          <Text style={styles.headerGreeting}>{titleConfig.greeting}</Text>
        ) : null}
        <Text style={styles.headerName}>{titleConfig.name}</Text>
      </View>

      <TouchableOpacity style={styles.notificationBtn}>
        <MaterialIcons name="notifications-none" size={24} color={Colors.textPrimary} />
        <View style={styles.notifBadge}>
          <Text style={styles.notifBadgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
  },
  hamburgerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 4,
  },
  headerGreeting: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textSecondary,
  },
  headerName: {
    fontSize: 20,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  notificationBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    backgroundColor: Colors.error,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  notifBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: Typography.fontFamilyBold,
  },
});
