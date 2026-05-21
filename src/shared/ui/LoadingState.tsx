import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors, spacing, radii } from './theme';

const SkeletonCard: React.FC<{ opacity: Animated.Value }> = ({ opacity }) => (
  <Animated.View style={[styles.card, { opacity }]}>
    <View style={styles.circle} />
    <View style={styles.lines}>
      <View style={[styles.line, styles.lineLong]} />
      <View style={[styles.line, styles.lineShort, styles.lineGap]} />
    </View>
  </Animated.View>
);

const LoadingState: React.FC = () => {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={styles.container}>
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} opacity={pulseAnim} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.base, paddingTop: spacing.sm },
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
  circle: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.surface2 },
  lines: { flex: 1 },
  line: { height: 10, borderRadius: 5, backgroundColor: colors.surface2 },
  lineLong: { width: '75%' },
  lineShort: { width: '40%' },
  lineGap: { marginTop: spacing.xs },
});

export default LoadingState;
