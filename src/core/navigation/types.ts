import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { Task } from '../types';

export type RootStackParamList = {
  MainTabs: undefined;
  TaskList: undefined;
  TaskDetail: { task: Task };
  CreateTask: undefined;
};

export type BottomTabParamList = {
  TasksTab: undefined;
  CreateTab: undefined;
};

export type TaskListNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TaskList'>;
export type TaskDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TaskDetail'>;
export type TaskDetailRouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;
export type CreateTaskNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateTask'>;
