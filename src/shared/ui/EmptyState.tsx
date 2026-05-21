import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, typography } from './theme';

interface Props {
  iconName: string;
  title: string;
  subtitle: string;
}

const EmptyState: React.FC<Props> = ({ iconName, title, subtitle }) => (
  <View style={styles.container}>
    <View style={styles.iconWrap}>
      <MaterialIcons name={iconName} size={34} color={colors.accent} />
    </View>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.base,
  },
  title: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.sm,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: typography.sm * typography.relaxed,
  },
});

export default EmptyState;
