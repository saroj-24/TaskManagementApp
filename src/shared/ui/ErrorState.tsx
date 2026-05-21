import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from './theme';

interface Props {
  message?: string;
  onRetry?: () => void;
}

const ErrorState: React.FC<Props> = ({
  message = 'Something went wrong while loading.',
  onRetry,
}) => (
  <View style={styles.container}>
    <View style={styles.iconWrap}>
      <MaterialIcons name="error-outline" size={34} color={colors.rose} />
    </View>

    <Text style={styles.title}>Failed to load</Text>
    <Text style={styles.message}>{message}</Text>

    {onRetry && (
      <TouchableOpacity style={styles.btn} onPress={onRetry} activeOpacity={0.8}>
        <MaterialIcons name="refresh" size={18} color="#fff" />
        <Text style={styles.btnText}>Try Again</Text>
      </TouchableOpacity>
    )}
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
    backgroundColor: colors.roseBg,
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
  message: {
    fontSize: typography.sm,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: typography.sm * typography.relaxed,
    marginBottom: spacing.xl,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
  },
  btnText: {
    color: '#fff',
    fontSize: typography.sm,
    fontWeight: typography.semiBold,
  },
});

export default ErrorState;
