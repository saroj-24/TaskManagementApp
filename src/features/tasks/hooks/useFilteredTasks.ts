import { useMemo, useState, useCallback } from 'react';
import { useGetTodosQuery, useInvalidateTodosMutation } from '../../../core/api/todosApi';
import { useAppSelector } from '../../../core/store/hooks';
import type { Task } from '../types';

const normalize = (value: string) => value.trim().toLowerCase();

const useFilteredTasks = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: apiTasks, isLoading, isFetching, isError, refetch } = useGetTodosQuery();
  const [invalidateTodos] = useInvalidateTodosMutation();
  const localTasks = useAppSelector(state => state.tasks.localTasks);
  const activeFilter = useAppSelector(state => state.tasks.activeFilter);
  const statusOverrides = useAppSelector(state => state.tasks.statusOverrides);
  const deletedApiTaskIds = useAppSelector(state => state.tasks.deletedApiTaskIds);

  const refreshTasks = useCallback(async () => {
    await invalidateTodos().unwrap();
    refetch();
  }, [invalidateTodos, refetch]);

  const tasks = useMemo<Task[]>(() => {
    const patchedApi: Task[] = (apiTasks ?? [])
      .filter(task => !deletedApiTaskIds.includes(task.id))
      .map(task => {
        const override = statusOverrides[String(task.id)];

        return override !== undefined ? { ...task, completed: override } : task;
      });

    let all: Task[] = [...localTasks, ...patchedApi];

    if (activeFilter === 'completed') {
      all = all.filter(task => task.completed);
    }

    if (activeFilter === 'pending') {
      all = all.filter(task => !task.completed);
    }

    const query = normalize(searchQuery);

    if (query) {
      all = all.filter(task => task.title.toLowerCase().includes(query));
    }

    return all;
  }, [apiTasks, localTasks, activeFilter, statusOverrides, deletedApiTaskIds, searchQuery]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    tasks,
    isLoading,
    isFetching,
    isError,
    refetch: refreshTasks,
    activeFilter,
    searchQuery,
    setSearchQuery,
    clearSearch,
  };
};

export default useFilteredTasks;
