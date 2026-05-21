import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';
import { getTaskDate, isLocalTask } from '../types';
import type { Task } from '../types';

const formatDateTime = (value?: string) => {
  if (!value) return 'Not available';
  return new Date(value).toLocaleString();
};

interface Props {
  task: Task;
}

const TaskMetaCard: React.FC<Props> = ({ task }) => {
  const source = isLocalTask(task) ? 'Local' : 'API';
  const dateLabel = isLocalTask(task) ? 'Created' : 'Fetched';

  return (
    <View style={styles.card}>
      <MetaRow icon="tag" label="Task ID" value={`#${task.id}`} />
      <Divider />

      <MetaRow icon="storage" label="Source" value={source} valueColor={colors.accent} />
      <Divider />

      <MetaRow icon="event" label={dateLabel} value={formatDateTime(getTaskDate(task))} />
      <Divider />

      <MetaRow
        icon={task.completed ? 'check-circle-outline' : 'radio-button-unchecked'}
        label="Status"
        value={task.completed ? 'Completed' : 'Pending'}
        valueColor={task.completed ? colors.green : colors.yellow}
      />
    </View>
  );
};

const Divider = () => <View style={styles.divider} />;

const MetaRow: React.FC<{
  icon: string;
  label: string;
  value: string;
  valueColor?: string;
}> = ({ icon, label, value, valueColor }) => (
  <View style={styles.row}>
    <View style={styles.labelWrap}>
      <MaterialIcons name={icon} size={18} color={colors.muted} />
      <Text style={styles.label}>{label}</Text>
    </View>

    <Text style={[styles.value, valueColor ? { color: valueColor } : undefined]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.base,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  labelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    fontSize: typography.sm,
    color: colors.muted,
    fontWeight: typography.medium,
  },
  value: {
    flex: 1,
    fontSize: typography.sm,
    color: colors.text,
    fontWeight: typography.semiBold,
    textAlign: 'right',
  },
});

export default memo(TaskMetaCard);
