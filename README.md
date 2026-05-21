# TaskManagerApp

TaskManagerApp is a React Native task management application built with TypeScript. 
It fetches tasks from the JSONPlaceholder dummy API and handles create, update, delete, filter, search, and persistence locally using Redux Toolkit.


# Clone The Project
```bash
git clone https://github.com/username/TaskManagerApp.git
```
Go to the project folder:
```bash
cd TaskManagerApp
```
Install dependencies:
```bash
npm install
```

## Run The App
Start Metro:
```sh
npx react-native start
```

Run Android:
```sh
npx react-native  run-android
```

Run iOS:
```sh
npx react-native run-ios
```


## Features
- View tasks from the `/todos` API endpoint.
- View task details.
- Add new tasks locally.
- Update task status locally.
- Delete local tasks and hide API tasks locally.
- Filter tasks by All, Pending, and Done.
- Search tasks by title.
- Pull to refresh API data.
- Show loading, error, and empty states.
- Persist local tasks after app restart.
- Light theme UI with Material Icons.
- Bottom tab navigation.
- Environment-based API configuration using `.env`.


## API
The project uses the JSONPlaceholder dummy API:
```txt
https://jsonplaceholder.typicode.com
```
Main endpoint:
```txt
/todos
```

JSONPlaceholder does not permanently save create, update, or delete operations. Because of that, 
this app uses RTK Query only for API data fetching and uses Redux Toolkit for all local create, update, and delete behavior.

## Tech Stack
- React Native `0.84`
- React `19`
- TypeScript
- Redux Toolkit
- RTK Query
- React Redux
- Redux Persist
- AsyncStorage
- React Navigation
- Native Stack Navigator
- Bottom Tab Navigator
- React Native Config
- React Native Vector Icons

## Project Architecture
This project uses a **feature-based modular architecture** with `core`, `features`, and `shared` folders.
```txt
src
├── core
│   ├── api
│   ├── constants
│   ├── navigation
│   ├── store
│   └── types
├── features
│   └── tasks
│       ├── components
│       ├── hooks
│       ├── screens
│       ├── store
│       ├── index.ts
│       └── types.ts
├── shared
│   └── ui

```

### Why This Structure?
- `core` contains app-level infrastructure such as API setup, navigation, Redux store, constants, and global types.
- `features` contains business features. In this app, the main feature is `tasks`.
- `shared` contains reusable UI components and design tokens.
- `features/tasks/index.ts` works as the public API of the task feature, so other layers do not need to import deep internal files.

This structure makes the app easier to maintain, test, refactor, and explain.

## Folder And File Explanation

### `src/core/api/todosApi.ts`
This file contains the RTK Query API slice.
Responsibilities:
- Creates the API service with `createApi`.
- Uses `fetchBaseQuery` with `API_BASE_URL`.
- Fetches tasks from `/todos`.
- Fetches a single task using `/todos/:id`.
- Adds `fetchedAt` to API tasks because JSONPlaceholder todos do not include a date.
- Uses `providesTags` for cache tagging.
- Uses `invalidatesTags` for cache invalidation.
- Uses `keepUnusedDataFor` for cache retention.

Important concepts:

```ts
providesTags
invalidatesTags
keepUnusedDataFor
```

These help demonstrate RTK Query caching behavior.

### `src/core/constants/config.ts`

This file contains app configuration.
It reads the API URL from `.env` through `react-native-config`:
```ts
API_BASE_URL
```
If `.env` is missing, it falls back to:
```txt
https://jsonplaceholder.typicode.com
```

This keeps environment logic centralized and prevents repeating API URL logic across the app.
### `src/core/navigation/RootNavigator.tsx`

This file defines all app navigation.

It uses:

- `NavigationContainer`
- Native stack navigator
- Bottom tab navigator

Main navigation structure:

- `MainTabs`
    - Tasks tab
    - Create tab
- `TaskDetail`
- `CreateTask` modal route

The task list and create screen are available from bottom tabs, and task detail opens from the stack.

### `src/core/navigation/types.ts`

This file defines TypeScript types for navigation.

It makes navigation safer by declaring which screen receives which params.

Example:

```ts
TaskDetail: { task: Task };
```

This means `TaskDetailScreen` must receive a selected task.

### `src/core/store/store.ts`
This file configures the Redux store.
It combines:
- RTK Query reducer
- Task feature reducer
- Redux Persist
- AsyncStorage persistence

Persisted task data includes:
- `localTasks`
- `activeFilter`
- `statusOverrides`
- `deletedApiTaskIds`
This allows locally created tasks and local task changes to remain available after the app is killed and opened again.

### `src/core/store/hooks.ts`
This file exports typed Redux hooks:
```ts
useAppDispatch
useAppSelector
```
These are used instead of plain `useDispatch` and `useSelector` so TypeScript understands the app's `RootState` and `AppDispatch`.

### `src/core/types/index.ts`
This file defines the main task data models.

Important types:
- `ApiTask`
- `LocalTask`
- `Task`
- `FilterType`

Important helper functions:
- `isLocalTask`
- `isApiTask`
- `getTaskDate`

`Task` is a union type:

```ts
ApiTask | LocalTask
```

This allows the UI to work with both API tasks and locally created tasks.

## Task Feature Explanation

### `src/features/tasks/index.ts`
This is the public API for the task feature.
It exports:
- Screens
- Reducer
- Types
Other folders can import from this file instead of reaching into internal task files.

### `src/features/tasks/types.ts`
This file re-exports task types and helpers from `core/types`.
It keeps task feature imports clean and consistent.

### `src/features/tasks/store/tasksSlice.ts`
This file manages all local task state using Redux Toolkit.

State includes:
- `localTasks`: tasks created inside the app.
- `activeFilter`: current filter selected by the user.
- `statusOverrides`: local status changes for API tasks.
- `deletedApiTaskIds`: API task IDs hidden locally after delete.

Reducers include:
- `addLocalTask`
- `setFilter`
- `toggleLocalTaskStatus`
- `setApiTaskStatus`
- `removeLocalTask`
- `removeApiTask`

Because JSONPlaceholder is a dummy API, updates and deletes are stored locally instead of being sent permanently to the server.

### `src/features/tasks/hooks/useFilteredTasks.ts`
This custom hook contains the main task list logic.
It:
- Fetches API tasks using RTK Query.
- Reads local tasks from Redux.
- Reads active filter from Redux.
- Reads local API status overrides.
- Reads locally deleted API task IDs.
- Merges API tasks and local tasks.
- Applies status overrides.
- Hides deleted API tasks.
- Applies search.
- Applies filter.
- Exposes refresh state for pull to refresh.
This keeps `TaskListScreen` focused on rendering instead of business logic.

### `src/features/tasks/hooks/useCreateTask.ts`
This hook manages the create task form.
It handles:
- Title state
- Status state
- Validation
- Numeric local ID generation starting from `101`
- Creating the `LocalTask` object
- Dispatching `addLocalTask`
This keeps `CreateTaskScreen` clean.

### `src/features/tasks/hooks/useTaskById.ts`
This hook gets the latest version of a selected task for the detail screen.
For local tasks:
- It checks Redux for the latest local task.

For API tasks:
- It can fetch the latest API task by ID.
- It applies local status overrides.
This ensures task detail data stays updated.

## Screens
### `src/features/tasks/screens/TaskListScreen.tsx`
This screen displays the task list.
It includes:
- Page title
- Task count
- Search input
- Filter bar
- Task list
- Pull to refresh
- Floating add button
- Loading state
- Error state
- Empty state
It uses:
- `useFilteredTasks`
- `TaskCard`
- `FilterBar`
- `LoadingState`
- `ErrorState`
- `EmptyState`

### `src/features/tasks/screens/CreateTaskScreen.tsx`
This screen allows users to create a local task.
It includes:
- Custom header
- Created date display
- Task title input
- Pending / Completed status selector
- Save button
- Validation error display
When the user saves, the task is stored locally in Redux and persisted through Redux Persist.

### `src/features/tasks/screens/TaskDetailScreen.tsx`
This screen shows task details and actions.
It includes:
- Task status header
- Task title
- Task metadata
- Delete action
- Mark Done / Mark Pending action

The screen has been refactored to use smaller components:
- `TaskDetailHeader`
- `TaskMetaCard`
- `TaskDetailActions`

## Task Components
### `src/features/tasks/components/TaskCard.tsx`
Displays one task in the list.
It shows:
- Task icon
- Task title
- Date
- Status badge
- Source badge
- Chevron icon

### `src/features/tasks/components/FilterBar.tsx`
Displays filter options:
- All
- Pending
- Done
Each active filter has its own color:
- All: blue
- Pending: yellow
- Done: green

### `src/features/tasks/components/TaskDetailHeader.tsx`
Displays the status badge and title on the task detail screen.

### `src/features/tasks/components/TaskMetaCard.tsx`
Displays task metadata:
- Task ID
- Source
- Created or fetched date
- Status

### `src/features/tasks/components/TaskDetailActions.tsx`
Displays task detail action buttons:
- Delete
- Done / Pending

## Shared UI Components
### `src/shared/ui/Badge.tsx`
Reusable badge component for labels like:
- Pending
- Completed
- Local
- API

### `src/shared/ui/EmptyState.tsx`
Reusable empty state component with icon, title, and subtitle.

### `src/shared/ui/ErrorState.tsx`
Reusable error component with a retry button.

### `src/shared/ui/LoadingState.tsx`
Reusable loading/skeleton component.

### `src/shared/ui/theme.ts`
Central design tokens:
- Colors
- Typography
- Spacing
- Border radius
- Shared styles
This keeps the UI consistent across the project.


## Environment Variables
Create a `.env` file in the project root:
```env
API_BASE_URL=##########################
```
The `.env` file is ignored by git for security and environment separation.


## Android Notes
For React Native Vector Icons on Android, make sure this line exists in `android/app/build.gradle`:
```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```


## iOS Notes
For Material Icons on iOS, make sure `MaterialIcons.ttf` is included in `Info.plist`:
```xml
<key>UIAppFonts</key>
<array>
  <string>MaterialIcons.ttf</string>
</array>
```

## Author
**Saorj Yadav**
