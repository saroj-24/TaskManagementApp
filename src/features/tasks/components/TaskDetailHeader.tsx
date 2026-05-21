import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';

interface Props {
  title: string;
  completed: boolean;
}

const TaskDetailHeader: React.FC<Props> = ({ title, completed }) => (
  <>
    <View style={[styles.badge, completed ? styles.badgeDone : styles.badgePending]}>
      <MaterialIcons
        name={completed ? 'check-circle' : 'schedule'}
        size={18}
        color={completed ? colors.green : colors.yellow}
      />
      <Text style={[styles.badgeText, completed ? styles.badgeTextDone : styles.badgeTextPending]}>
        {completed ? 'Completed' : 'Pending'}
      </Text>
    </View>

    <Text style={[styles.title, completed && styles.titleDone]}>{title}</Text>
  </>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    gap: spacing.xs,
    marginBottom: spacing.base,
  },
  badgeDone: { backgroundColor: colors.greenBg },
  badgePending: { backgroundColor: colors.yellowBg },
  badgeText: { fontSize: typography.xs, fontWeight: typography.bold },
  badgeTextDone: { color: colors.green },
  badgeTextPending: { color: colors.yellow },
  title: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.text,
    lineHeight: typography.xl * 1.3,
    marginBottom: spacing.xl,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: colors.muted,
  },
});

export default memo(TaskDetailHeader);
