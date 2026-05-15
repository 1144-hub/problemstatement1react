import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme';

export const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileHeaderCard}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>M</Text>
        </View>
        <Text style={styles.profileName}>Meghna</Text>
        <Text style={styles.profileEmail}>meghanatm03@gmail.com</Text>
        <TouchableOpacity style={styles.editBtn}>
          <MaterialIcons name="edit" size={16} color="#fff" />
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Information</Text>
        <View style={styles.item}>
          <MaterialIcons name="phone" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View>
            <Text style={styles.itemTitle}>Phone</Text>
            <Text style={styles.itemSub}>+91 98765 43210</Text>
          </View>
        </View>
        <View style={styles.item}>
          <MaterialIcons name="cake" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View>
            <Text style={styles.itemTitle}>Date of Birth</Text>
            <Text style={styles.itemSub}>15 March 1995</Text>
          </View>
        </View>
        <View style={[styles.item, { borderBottomWidth: 0 }]}>
          <MaterialIcons name="location-on" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View>
            <Text style={styles.itemTitle}>Location</Text>
            <Text style={styles.itemSub}>Bangalore, India</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Summary</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Documents</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Lockers</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Shared</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: Spacing.lg,
  },
  profileHeaderCard: {
    backgroundColor: Colors.primaryDark,
    borderRadius: Radius.lg,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontFamily: Typography.fontFamilyBold,
    color: '#fff',
  },
  profileName: {
    fontSize: 22,
    fontFamily: Typography.fontFamilyBold,
    color: '#fff',
  },
  profileEmail: {
    fontSize: 13,
    fontFamily: Typography.fontFamilyRegular,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
  editBtn: {
    marginTop: 14,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  editBtnText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: Typography.fontFamilySemiBold,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: Typography.fontFamilySemiBold,
    color: Colors.textHint,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  itemIcon: {
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 14,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
  },
  itemSub: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    backgroundColor: Colors.primarySurface,
    borderRadius: Radius.sm,
  },
  statValue: {
    fontSize: 24,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: Typography.fontFamilyMedium,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
