import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, radii } from './theme';

type BadgeVariant = 'pending' | 'completed' | 'local' | 'api';

interface Props {
  variant: BadgeVariant;
  label: string;
}

const variantStyles: Record<BadgeVariant, { bg: string; textColor: string }> = {
  pending: { bg: colors.yellowBg, textColor: colors.yellow },
  completed: { bg: colors.greenBg, textColor: colors.green },
  local: { bg: 'rgba(108,99,255,0.15)', textColor: colors.accent },
  api: { bg: 'rgba(108,99,255,0.08)', textColor: colors.accent },
};

const Badge: React.FC<Props> = ({ variant, label }) => {
  const { bg, textColor } = variantStyles[variant];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: typography.bold,
  },
});

export default memo(Badge);
