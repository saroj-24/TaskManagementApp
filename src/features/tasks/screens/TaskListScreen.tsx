import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ListRenderItemInfo,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppDispatch } from '../../../core/store/hooks';
import { setFilter } from '../store/tasksSlice';
import LoadingState from '../../../shared/ui/LoadingState';
import ErrorState from '../../../shared/ui/ErrorState';
import EmptyState from '../../../shared/ui/EmptyState';
import { colors, spacing, radii, typography } from '../../../shared/ui/theme';
import type { Task, FilterType } from '../types';
import type { TaskListNavigationProp } from '../../../core/navigation/types';
import useFilteredTasks from '../hooks/useFilteredTasks.ts';
import TaskCard from '../components/TaskCard.tsx';
import FilterBar from '../components/FilterBar.tsx';

const EMPTY_MESSAGES: Record<FilterType, { iconName: string; title: string; subtitle: string }> = {
  all: {
    iconName: 'assignment',
    title: 'No tasks yet',
    subtitle: 'Tap + to create your first task.',
  },
  pending: {
    iconName: 'task-alt',
    title: 'All caught up',
    subtitle: 'No pending tasks right now.',
  },
  completed: {
    iconName: 'inbox',
    title: 'Nothing completed yet',
    subtitle: 'Finish a task and it will appear here.',
  },
};

interface Props {
  navigation: TaskListNavigationProp;
}

const TaskListScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const {
    tasks,
    isLoading,
    isFetching,
    isError,
    refetch,
    activeFilter,
    searchQuery,
    setSearchQuery,
    clearSearch,
  } = useFilteredTasks();

  const handleFilterChange = useCallback(
    (filter: FilterType) => dispatch(setFilter(filter)),
    [dispatch],
  );

  const handleTaskPress = useCallback(
    (task: Task) => navigation.navigate('TaskDetail', { task }),
    [navigation],
  );

  const handleCreate = useCallback(() => navigation.navigate('CreateTask'), [navigation]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => (
      <View style={styles.itemWrap}>
        <TaskCard task={item} onPress={handleTaskPress} />
      </View>
    ),
    [handleTaskPress],
  );

  const keyExtractor = useCallback((item: Task) => String(item.id), []);

  const Header = (
    <View style={styles.headerWrap}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>

        <View style={styles.countBadge}>
          <MaterialIcons name="assignment" size={20} color={colors.accent} />
          <Text style={styles.countText}>{tasks.length}</Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <MaterialIcons name="search" size={22} color={colors.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks"
          placeholderTextColor={colors.disabled}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {!!searchQuery && (
          <TouchableOpacity onPress={clearSearch} hitSlop={10}>
            <MaterialIcons name="close" size={20} color={colors.muted} />
          </TouchableOpacity>
        )}
      </View>

      <FilterBar activeFilter={activeFilter} onFilterChange={handleFilterChange} />
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
        {Header}
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
        {Header}
        <ErrorState message="Could not fetch tasks from the server." onRetry={refetch} />
      </SafeAreaView>
    );
  }

  const empty = searchQuery
    ? {
        iconName: 'search-off',
        title: 'No matching tasks',
        subtitle: 'Try a different search term.',
      }
    : EMPTY_MESSAGES[activeFilter];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />

      <FlatList<Task>
        data={tasks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={Header}
        ListEmptyComponent={
          <EmptyState iconName={empty.iconName} title={empty.title} subtitle={empty.subtitle} />
        }
        contentContainerStyle={[styles.list, tasks.length === 0 && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        onRefresh={refetch}
        refreshing={isFetching}
      />

      <TouchableOpacity style={styles.fab} onPress={handleCreate} activeOpacity={0.85}>
        <MaterialIcons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  headerWrap: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: typography.extraBold,
    color: colors.text,
  },
  countBadge: {
    height: 44,
    minWidth: 72,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  countText: {
    color: colors.accent,
    fontSize: typography.lg,
    fontWeight: typography.bold,
  },
  searchBox: {
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.base,
    color: colors.text,
    paddingVertical: 0,
  },
  list: {
    paddingBottom: spacing.xxxl + spacing.xl,
  },
  listEmpty: {
    flexGrow: 1,
  },
  itemWrap: {
    paddingHorizontal: spacing.base,
  },
  fab: {
    position: 'absolute',
    bottom: 55,
    right: spacing.xl,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accentGlow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 10,
  },
});

export default TaskListScreen;
