import React, { useCallback } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '../../../core/store/hooks';
import {
  toggleLocalTaskStatus,
  setApiTaskStatus,
  removeLocalTask,
  removeApiTask,
} from '../store/tasksSlice';
import useTaskById from '../hooks/useTaskById';
import { isApiTask, isLocalTask } from '../types';
import { colors, spacing } from '../../../shared/ui/theme';
import type { TaskDetailNavigationProp, TaskDetailRouteProp } from '../../../core/navigation/types';
import TaskDetailHeader from '../components/TaskDetailHeader';
import TaskMetaCard from '../components/TaskMetaCard';
import TaskDetailActions from '../components/TaskDetailActions';

interface Props {
  navigation: TaskDetailNavigationProp;
  route: TaskDetailRouteProp;
}

const TaskDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const dispatch = useAppDispatch();
  const task = useTaskById(route.params.task);
  const handleToggle = useCallback(() => {
    const newStatus = !task.completed;

    Alert.alert('Update Status', `Mark this task as ${newStatus ? 'completed' : 'pending'}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm',
        onPress: () => {
          if (isLocalTask(task)) {
            dispatch(toggleLocalTaskStatus(task.id));
          } else if (isApiTask(task)) {
            dispatch(setApiTaskStatus({ id: task.id, completed: newStatus }));
          }

          navigation.goBack();
        },
      },
    ]);
  }, [task, dispatch, navigation]);

  const handleDelete = useCallback(() => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (isLocalTask(task)) {
            dispatch(removeLocalTask(task.id));
          } else if (isApiTask(task)) {
            dispatch(removeApiTask(task.id));
          }

          navigation.goBack();
        },
      },
    ]);
  }, [task, dispatch, navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <TaskDetailHeader title={task.title} completed={task.completed} />
        <TaskMetaCard task={task} />
      </ScrollView>

      <TaskDetailActions
        completed={task.completed}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.base, paddingBottom: spacing.xxxl },
});

export default TaskDetailScreen;
