import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';
import Badge from '../../../shared/ui/Badge';
import { isLocalTask, Task } from '../types';
import { getTaskDate } from '../../../core/types';

interface Props {
  task: Task;
  onPress: (task: Task) => void;
}

const formatDate = (value?: string) => {
  if (!value) return 'No date';
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const TaskCard: React.FC<Props> = ({ task, onPress }) => {
  const local = isLocalTask(task);
  const date = getTaskDate(task);

  return (
    <TouchableOpacity
      style={[styles.card, task.completed && styles.cardDone]}
      onPress={() => onPress(task)}
      activeOpacity={0.75}
    >
      <View style={[styles.iconBox, task.completed && styles.iconBoxDone]}>
        <MaterialIcons
          name={task.completed ? 'check' : 'assignment'}
          size={18}
          color={task.completed ? '#fff' : colors.accent}
        />
      </View>

      <View style={styles.info}>
        <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={2}>
          {task.title}
        </Text>

        <View style={styles.metaRow}>
          <MaterialIcons name="event" size={14} color={colors.muted} />
          <Text style={styles.dateText}>{formatDate(date)}</Text>
        </View>

        <View style={styles.badgeRow}>
          <Badge
            variant={task.completed ? 'completed' : 'pending'}
            label={task.completed ? 'Completed' : 'Pending'}
          />
          <Badge variant={local ? 'local' : 'api'} label={local ? 'Local' : 'API'} />
        </View>
      </View>

      <MaterialIcons name="chevron-right" size={24} color={colors.disabled} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  cardDone: {
    opacity: 0.72,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxDone: {
    backgroundColor: colors.green,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: typography.sm,
    fontWeight: typography.semiBold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: colors.muted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  dateText: {
    fontSize: typography.xs,
    color: colors.muted,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
});

export default memo(TaskCard);
