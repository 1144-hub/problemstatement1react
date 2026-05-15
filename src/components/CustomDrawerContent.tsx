import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../theme';

export const CustomDrawerContent = (props: any) => {
  const [directoryExpanded, setDirectoryExpanded] = useState(false);
  const { navigation } = props;

  const navigateTo = (screenName: string) => {
    navigation.navigate(screenName);
  };

  const handleSignOut = () => {
    navigation.closeDrawer();
    Alert.alert('Sign Out clicked!', 'In the real app, this would trigger the auth sign-out flow.');
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>M</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.username}>Meghna</Text>
          <Text style={styles.email}>meghanatm03@gmail.com</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.closeDrawer()}>
          <MaterialIcons name="close" size={20} color={Colors.textHint} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.divider} />

      <View style={styles.nav}>
        {/* Directory Accordion */}
        <TouchableOpacity 
          style={styles.drawerItem} 
          onPress={() => setDirectoryExpanded(!directoryExpanded)}
        >
          <MaterialIcons name="folder-open" size={22} color={Colors.textSecondary} style={styles.itemIcon} />
          <Text style={styles.itemLabel}>Directory</Text>
          <MaterialIcons 
            name="expand-more" 
            size={20} 
            color={Colors.textHint} 
            style={{ transform: [{ rotate: directoryExpanded ? '180deg' : '0deg' }] }}
          />
        </TouchableOpacity>

        {directoryExpanded && (
          <View style={styles.subItems}>
            <TouchableOpacity 
              style={[styles.drawerItem, styles.drawerItemChild]}
              onPress={() => navigateTo('UserDirectory')}
            >
              <MaterialIcons name="people-outline" size={22} color={Colors.textSecondary} style={styles.itemIcon} />
              <Text style={styles.itemLabel}>User Directory</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.drawerItem, styles.drawerItemChild]}
              onPress={() => navigateTo('GlobalConnection')}
            >
              <MaterialIcons name="public" size={22} color={Colors.textSecondary} style={styles.itemIcon} />
              <Text style={styles.itemLabel}>Global Connection Directory</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Settings */}
        <TouchableOpacity 
          style={styles.drawerItem} 
          onPress={() => navigateTo('Settings')}
        >
          <MaterialIcons name="settings" size={22} color={Colors.textSecondary} style={styles.itemIcon} />
          <Text style={styles.itemLabel}>Settings</Text>
          <MaterialIcons name="expand-more" size={20} color={Colors.textHint} />
        </TouchableOpacity>

        <View style={styles.spacer} />

        {/* Sign Out */}
        <TouchableOpacity 
          style={[styles.drawerItem, { marginTop: 'auto' }]} 
          onPress={handleSignOut}
        >
          <MaterialIcons name="logout" size={22} color={Colors.error} style={styles.itemIcon} />
          <Text style={[styles.itemLabel, { color: Colors.error }]}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: Typography.fontFamilyBold,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
  },
  email: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textSecondary,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  nav: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
  },
  drawerItemChild: {
    paddingLeft: 48,
  },
  itemIcon: {
    marginRight: 12,
  },
  itemLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: Typography.fontFamilyMedium,
    color: Colors.textPrimary,
  },
  subItems: {
    overflow: 'hidden',
  },
  spacer: {
    flex: 1,
  },
});
