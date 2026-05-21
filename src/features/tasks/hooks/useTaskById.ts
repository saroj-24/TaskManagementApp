import { skipToken } from '@reduxjs/toolkit/query';
import { useGetTodoByIdQuery } from '../../../core/api/todosApi';
import { useAppSelector } from '../../../core/store/hooks';
import { isApiTask, isLocalTask } from '../types';
import type { Task } from '../types';

const useTaskById = (task: Task): Task => {
  const localTasks = useAppSelector(state => state.tasks.localTasks);
  const statusOverrides = useAppSelector(state => state.tasks.statusOverrides);
  const queryArg = isApiTask(task) ? task.id : skipToken;
  const { data: apiTask } = useGetTodoByIdQuery(queryArg);

  if (isLocalTask(task)) {
    const latest = localTasks.find(localTask => localTask.id === task.id);
    return latest ?? task;
  }

  const latestApiTask = apiTask ?? task;
  const override = statusOverrides[String(latestApiTask.id)];

  if (override !== undefined) {
    return { ...latestApiTask, completed: override };
  }

  return latestApiTask;
};

export default useTaskById;
