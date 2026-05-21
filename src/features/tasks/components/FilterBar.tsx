import React, { memo } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';
import type { FilterType } from '../types';

const OPTIONS: {
  label: string;
  value: FilterType;
  icon: string;
  activeColor: string;
  activeBg: string;
}[] = [
  {
    label: 'All',
    value: 'all',
    icon: 'list-alt',
    activeColor: colors.accent,
    activeBg: colors.accentSoft,
  },
  {
    label: 'Pending',
    value: 'pending',
    icon: 'radio-button-unchecked',
    activeColor: colors.yellow,
    activeBg: colors.yellowBg,
  },
  {
    label: 'Done',
    value: 'completed',
    icon: 'check-circle-outline',
    activeColor: colors.green,
    activeBg: colors.greenBg,
  },
];

interface Props {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const FilterBar: React.FC<Props> = ({ activeFilter, onFilterChange }) => (
  <View style={styles.container}>
    {OPTIONS.map(option => {
      const active = activeFilter === option.value;

      return (
        <TouchableOpacity
          key={option.value}
          style={[
            styles.tab,
            active && {
              backgroundColor: option.activeBg,
              borderColor: option.activeColor,
            },
          ]}
          onPress={() => onFilterChange(option.value)}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name={option.icon}
            size={17}
            color={active ? option.activeColor : colors.muted}
          />

          <Text
            style={[
              styles.label,
              active && {
                color: option.activeColor,
                fontWeight: typography.bold,
              },
            ]}
          >
            {option.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: spacing.xs,
    marginBottom: spacing.md,
    padding: 4,
    borderRadius: radii.md,
    backgroundColor: colors.surface2,
  },
  tab: {
    flex: 1,
    height: 38,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  label: {
    fontSize: typography.sm,
    color: colors.muted,
    fontWeight: typography.medium,
  },
});

export default memo(FilterBar);
