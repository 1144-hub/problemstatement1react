import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../theme';

const USERS = [
  { id: '1', name: 'Arjun Sharma', role: 'Cardiologist • Mumbai', initial: 'A', color: '#E91E63', connected: false },
  { id: '2', name: 'Priya Reddy', role: 'General Physician • Hyderabad', initial: 'P', color: '#9C27B0', connected: true },
  { id: '3', name: 'Rahul Gupta', role: 'Dermatologist • Delhi', initial: 'R', color: '#FF9800', connected: false },
  { id: '4', name: 'Sneha Iyer', role: 'Pediatrician • Chennai', initial: 'S', color: '#4CAF50', connected: false },
  { id: '5', name: 'Vikram Patel', role: 'Neurologist • Pune', initial: 'V', color: '#3F51B5', connected: false },
];

export const DirectoryScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={24} color={Colors.textHint} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search users..."
          placeholderTextColor={Colors.textHint}
        />
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {USERS.map((user) => (
          <View key={user.id} style={styles.userCard}>
            <View style={[styles.avatar, { backgroundColor: user.color }]}>
              <Text style={styles.avatarText}>{user.initial}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userRole}>{user.role}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.connectBtn, user.connected && styles.connectedBtn]}
            >
              <Text style={[styles.connectBtnText, user.connected && styles.connectedBtnText]}>
                {user.connected ? 'Connected' : 'Connect'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    padding: Spacing.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.xl,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textPrimary,
  },
  list: {
    gap: 10,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Typography.fontFamilyBold,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
  },
  userRole: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  connectBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 16,
  },
  connectBtnText: {
    color: Colors.primary,
    fontSize: 12,
    fontFamily: Typography.fontFamilySemiBold,
  },
  connectedBtn: {
    backgroundColor: Colors.primarySurface,
    borderColor: 'transparent',
  },
  connectedBtnText: {
    color: Colors.primary,
  },
});
