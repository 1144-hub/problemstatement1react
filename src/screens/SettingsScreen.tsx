import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../theme';

export const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.group}>
        <Text style={styles.groupTitle}>General</Text>
        <View style={styles.item}>
          <MaterialIcons name="dark-mode" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Dark Mode</Text>
            <Text style={styles.itemSub}>Switch to dark theme</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: Colors.primary }} />
        </View>
        <View style={styles.item}>
          <MaterialIcons name="notifications" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Notifications</Text>
            <Text style={styles.itemSub}>Push notifications</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: Colors.primary }} />
        </View>
        <View style={[styles.item, { borderBottomWidth: 0 }]}>
          <MaterialIcons name="language" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Language</Text>
            <Text style={styles.itemSub}>English (US)</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={Colors.textHint} />
        </View>
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Privacy & Security</Text>
        <View style={styles.item}>
          <MaterialIcons name="fingerprint" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Biometric Lock</Text>
            <Text style={styles.itemSub}>Use fingerprint to unlock</Text>
          </View>
          <Switch value={biometric} onValueChange={setBiometric} trackColor={{ true: Colors.primary }} />
        </View>
        <View style={styles.item}>
          <MaterialIcons name="lock" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Change Password</Text>
            <Text style={styles.itemSub}>Update your password</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={Colors.textHint} />
        </View>
        <View style={[styles.item, { borderBottomWidth: 0 }]}>
          <MaterialIcons name="security" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Two-Factor Auth</Text>
            <Text style={styles.itemSub}>Add extra security</Text>
          </View>
          <Switch value={twoFactor} onValueChange={setTwoFactor} trackColor={{ true: Colors.primary }} />
        </View>
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>About</Text>
        <View style={styles.item}>
          <MaterialIcons name="info" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>App Version</Text>
            <Text style={styles.itemSub}>v2.4.1 (Build 1087)</Text>
          </View>
        </View>
        <View style={[styles.item, { borderBottomWidth: 0 }]}>
          <MaterialIcons name="description" size={22} color={Colors.primary} style={styles.itemIcon} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Terms of Service</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={Colors.textHint} />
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
  group: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  groupTitle: {
    fontSize: 13,
    fontFamily: Typography.fontFamilySemiBold,
    color: Colors.textHint,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  itemIcon: {
    marginRight: 12,
  },
  itemText: {
    flex: 1,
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
});
