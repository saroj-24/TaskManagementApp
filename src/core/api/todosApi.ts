import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../constants/config';
import type { ApiTask } from '../types';

export const todosApi = createApi({
  reducerPath: 'todosApi',

  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),

  tagTypes: ['Todos'],

  endpoints: builder => ({
    getTodos: builder.query<ApiTask[], void>({
      query: () => '/todos',
      providesTags: result =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Todos' as const, id })),
              { type: 'Todos' as const, id: 'LIST' },
            ]
          : [{ type: 'Todos' as const, id: 'LIST' }],
      keepUnusedDataFor: 300,
      transformResponse: (response: ApiTask[]) => {
        const fetchedAt = new Date().toISOString();

        return response.slice(0, 20).map(task => ({
          ...task,
          fetchedAt,
        }));
      },
    }),

    getTodoById: builder.query<ApiTask, number>({
      query: id => `/todos/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Todos' as const, id }],
      transformResponse: (response: ApiTask) => ({
        ...response,
        fetchedAt: new Date().toISOString(),
      }),
    }),
    invalidateTodos: builder.mutation<null, void>({
      queryFn: () => ({ data: null }),
      invalidatesTags: [{ type: 'Todos' as const, id: 'LIST' }],
    }),
  }),
});

export const { useGetTodosQuery, useGetTodoByIdQuery, useInvalidateTodosMutation } = todosApi;
