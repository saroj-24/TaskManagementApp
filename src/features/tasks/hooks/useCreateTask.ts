import { useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { addLocalTask } from '../store/tasksSlice';
import type { LocalTask, FilterType } from '../types';

const MAX_LENGTH = 120;
const FIRST_LOCAL_TASK_ID = 101;

interface UseCreateTaskReturn {
  title: string;
  completed: boolean;
  titleError: string;
  charsLeft: number;
  handleTitleChange: (text: string) => void;
  handleStatusChange: (status: FilterType) => void;
  handleSave: () => LocalTask | null;
}

const useCreateTask = (): UseCreateTaskReturn => {
  const dispatch = useAppDispatch();
  const localTasks = useAppSelector(state => state.tasks.localTasks);
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);
  const [titleError, setTitleError] = useState('');
  const validate = useCallback((): boolean => {
    const trimmed = title.trim();

    if (!trimmed) {
      setTitleError('Task title is required.');
      return false;
    }

    if (trimmed.length < 3) {
      setTitleError('Title must be at least 3 characters.');
      return false;
    }

    setTitleError('');
    return true;
  }, [title]);

  const handleTitleChange = useCallback(
    (text: string) => {
      setTitle(text);

      if (titleError) {
        setTitleError('');
      }
    },
    [titleError],
  );

  const handleStatusChange = useCallback((status: FilterType) => {
    setCompleted(status === 'completed');
  }, []);

  const getNextLocalId = useCallback(() => {
    if (localTasks.length === 0) {
      return FIRST_LOCAL_TASK_ID;
    }

    const maxLocalId = Math.max(...localTasks.map(task => task.id));
    return maxLocalId + 1;
  }, [localTasks]);

  const handleSave = useCallback((): LocalTask | null => {
    if (!validate()) {
      return null;
    }

    const newTask: LocalTask = {
      id: getNextLocalId(),
      title: title.trim(),
      completed,
      isLocal: true,
      createdAt: new Date().toISOString(),
    };

    dispatch(addLocalTask(newTask));
    return newTask;
  }, [validate, getNextLocalId, title, completed, dispatch]);

  return {
    title,
    completed,
    titleError,
    charsLeft: MAX_LENGTH - title.length,
    handleTitleChange,
    handleStatusChange,
    handleSave,
  };
};

export default useCreateTask;
