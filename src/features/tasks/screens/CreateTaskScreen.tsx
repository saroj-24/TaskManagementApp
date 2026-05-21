import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import useCreateTask from '../hooks/useCreateTask';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';
import type { CreateTaskNavigationProp } from '../../../core/navigation/types';

interface Props {
  navigation: CreateTaskNavigationProp;
}

const CreateTaskScreen: React.FC<Props> = ({ navigation }) => {
  const { title, completed, titleError, handleTitleChange, handleStatusChange, handleSave } =
    useCreateTask();

  const createdDate = new Date().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const onSave = () => {
    const task = handleSave();
    if (!task) return;

    Alert.alert('Task Added', `"${task.title}" was saved to your list.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const canSave = title.trim().length > 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.75}
          >
            <MaterialIcons name="close" size={22} color={colors.icon} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>New Task</Text>

          <View style={styles.headerButtonPlaceholder} />
        </View>

        <View style={styles.content}>
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.formCard}>
              <View style={styles.dateRow}>
                <View style={styles.dateIcon}>
                  <MaterialIcons name="event" size={20} color={colors.accent} />
                </View>
                <View>
                  <Text style={styles.dateLabel}>Created</Text>
                  <Text style={styles.dateValue}>{createdDate}</Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Task Title</Text>

                <TextInput
                  style={[
                    styles.input,
                    titleError ? styles.inputError : undefined,
                    title.length > 0 ? styles.inputActive : undefined,
                  ]}
                  placeholder="Write your task here"
                  placeholderTextColor={colors.disabled}
                  value={title}
                  onChangeText={handleTitleChange}
                  maxLength={1200}
                  returnKeyType="done"
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />

                {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}
              </View>

              <View style={styles.sectionLast}>
                <Text style={styles.label}>Status</Text>

                <View style={styles.statusRow}>
                  <TouchableOpacity
                    style={[styles.statusOption, !completed && styles.statusPendingActive]}
                    onPress={() => handleStatusChange('pending')}
                    activeOpacity={0.8}
                  >
                    <MaterialIcons
                      name={!completed ? 'radio-button-checked' : 'radio-button-unchecked'}
                      size={20}
                      color={!completed ? colors.yellow : colors.muted}
                    />
                    <Text style={[styles.statusText, !completed && styles.statusPendingText]}>
                      Pending
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.statusOption, completed && styles.statusCompletedActive]}
                    onPress={() => handleStatusChange('completed')}
                    activeOpacity={0.8}
                  >
                    <MaterialIcons
                      name={completed ? 'check-circle' : 'check-circle-outline'}
                      size={20}
                      color={completed ? colors.green : colors.muted}
                    />
                    <Text style={[styles.statusText, completed && styles.statusCompletedText]}>
                      Completed
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
            onPress={onSave}
            disabled={!canSave}
            activeOpacity={0.85}
          >
            <MaterialIcons name="save" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Save Task</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  flex1: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    height: 64,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonPlaceholder: {
    width: 42,
    height: 42,
  },
  headerTitle: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.text,
  },
  container: {
    padding: spacing.base,
    paddingBottom: spacing.xxxl,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: spacing.base,
    marginTop: spacing.md,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.accentSoft,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  dateIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateLabel: {
    fontSize: typography.xs,
    color: colors.muted,
    fontWeight: typography.medium,
    marginBottom: 2,
  },
  dateValue: {
    fontSize: typography.sm,
    color: colors.accent,
    fontWeight: typography.bold,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionLast: {
    marginBottom: 0,
  },
  label: {
    fontSize: typography.xs,
    color: colors.muted,
    fontWeight: typography.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  input: {
    minHeight: 118,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.base,
    color: colors.text,
    lineHeight: typography.base * 1.5,
  },
  inputActive: {
    borderColor: colors.accent,
    backgroundColor: colors.surface,
  },
  inputError: {
    borderColor: colors.rose,
  },
  errorText: {
    marginTop: spacing.sm,
    fontSize: typography.xs,
    color: colors.rose,
    fontWeight: typography.medium,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statusOption: {
    flex: 1,
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  statusPendingActive: {
    borderColor: colors.yellow,
    backgroundColor: colors.yellowBg,
  },
  statusCompletedActive: {
    borderColor: colors.green,
    backgroundColor: colors.greenBg,
  },
  statusText: {
    fontSize: typography.sm,
    color: colors.muted,
    fontWeight: typography.semiBold,
  },
  statusPendingText: {
    color: colors.yellow,
    fontWeight: typography.bold,
  },
  statusCompletedText: {
    color: colors.green,
    fontWeight: typography.bold,
  },
  footer: {
    padding: spacing.base,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  saveButton: {
    height: 54,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    elevation: 4,
  },
  saveButtonDisabled: {
    opacity: 0.45,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: typography.base,
    fontWeight: typography.bold,
  },
});

export default CreateTaskScreen;
