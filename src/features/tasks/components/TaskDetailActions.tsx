import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';

interface Props {
  completed: boolean;
  onDelete: () => void;
  onToggle: () => void;
}

const TaskDetailActions: React.FC<Props> = ({ completed, onDelete, onToggle }) => (
  <View style={styles.actions}>
    <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={onDelete} activeOpacity={0.8}>
      <MaterialIcons name="delete-outline" size={18} color="#fff" />
      <Text style={styles.primaryText}>Delete</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.btn, styles.btnPrimary, completed && styles.btnWarn]}
      onPress={onToggle}
      activeOpacity={0.8}
    >
      <MaterialIcons
        name={completed ? 'undo' : 'check'}
        size={18}
        color={completed ? colors.yellow : '#fff'}
      />
      <Text style={[styles.primaryText, completed && styles.warnText]}>
        {completed ? 'Pending' : 'Done'}
      </Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.base,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  btn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  btnPrimary: { backgroundColor: colors.accent },
  btnDanger: { backgroundColor: colors.rose },
  btnWarn: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.yellow,
  },
  primaryText: {
    color: '#fff',
    fontSize: typography.sm,
    fontWeight: typography.semiBold,
  },
  warnText: { color: colors.yellow },
});

export default memo(TaskDetailActions);
