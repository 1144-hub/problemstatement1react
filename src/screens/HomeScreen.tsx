import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography, Shadows } from '../theme';

export const HomeScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.actionCards}>
        <TouchableOpacity style={[styles.actionCard, styles.actionCardCreate]}>
          <MaterialIcons name="add" size={28} color="#fff" />
          <View>
            <Text style={styles.actionCardCreateTitle}>Create Locker</Text>
            <Text style={styles.actionCardCreateSub}>Add a new data locker</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionCard, styles.actionCardConsent]}>
          <MaterialIcons name="verified" size={28} color={Colors.primary} />
          <View>
            <Text style={styles.actionCardConsentTitle}>Consent</Text>
            <Text style={styles.actionCardConsentSub}>Manage approvals</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>My Lockers</Text>

      <View style={styles.lockerCard}>
        <View style={styles.lockerHeader}>
          <MaterialIcons name="health-and-safety" size={24} color={Colors.primary} style={styles.lockerIcon} />
          <View style={styles.lockerInfo}>
            <Text style={styles.lockerTitle}>Meghna Health Document Locker</Text>
            <Text style={styles.lockerDesc}>Meghna Health Document Locker Description</Text>
          </View>
          <View style={styles.lockerActions}>
            <TouchableOpacity style={styles.iconBtnEdit}>
              <MaterialIcons name="edit" size={18} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtnDelete}>
              <MaterialIcons name="delete" size={18} color={Colors.error} />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.openLockerBtn}>
          <Text style={styles.openLockerBtnText}>Open Locker</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.lockerCard}>
        <View style={styles.lockerHeader}>
          <MaterialIcons name="lock" size={24} color={Colors.primary} style={styles.lockerIcon} />
          <View style={styles.lockerInfo}>
            <Text style={styles.lockerTitle}>My Documents</Text>
            <Text style={styles.lockerDesc}>My documents</Text>
          </View>
          <View style={styles.lockerActions}>
            <TouchableOpacity style={styles.iconBtnEdit}>
              <MaterialIcons name="edit" size={18} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtnDelete}>
              <MaterialIcons name="delete" size={18} color={Colors.error} />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.openLockerBtn}>
          <Text style={styles.openLockerBtnText}>Open Locker</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.lockerCardAdd}>
        <MaterialIcons name="add-circle-outline" size={32} color={Colors.primary} />
        <Text style={styles.lockerCardAddText}>Add New Locker</Text>
      </TouchableOpacity>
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
  actionCards: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  actionCard: {
    flex: 1,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  actionCardCreate: {
    backgroundColor: Colors.primary, // should be gradient but solid is fine for demo
  },
  actionCardConsent: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  actionCardCreateTitle: {
    color: '#fff',
    fontFamily: Typography.fontFamilyBold,
    fontSize: 14,
  },
  actionCardCreateSub: {
    color: '#fff',
    fontFamily: Typography.fontFamilyRegular,
    fontSize: 11,
    opacity: 0.8,
  },
  actionCardConsentTitle: {
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamilyBold,
    fontSize: 14,
  },
  actionCardConsentSub: {
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamilyRegular,
    fontSize: 11,
    opacity: 0.8,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  lockerCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  lockerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  lockerIcon: {
    marginTop: 2,
  },
  lockerInfo: {
    flex: 1,
  },
  lockerTitle: {
    fontSize: 14,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  lockerDesc: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyRegular,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  lockerActions: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  iconBtnEdit: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primarySurface,
  },
  iconBtnDelete: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFEBEE',
  },
  openLockerBtn: {
    width: '100%',
    padding: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primary, // gradient
    alignItems: 'center',
  },
  openLockerBtnText: {
    color: '#fff',
    fontFamily: Typography.fontFamilySemiBold,
    fontSize: 14,
  },
  lockerCardAdd: {
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    padding: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockerCardAddText: {
    color: Colors.primary,
    fontFamily: Typography.fontFamilySemiBold,
    marginTop: Spacing.sm,
  },
});
