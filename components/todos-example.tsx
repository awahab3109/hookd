'use client';

import { useTodos } from '@/lib/queries/useTodos';

export function TodosExample() {
  const { data: todos, isLoading, error } = useTodos();

  if (isLoading) return <div>Loading todos...</div>;
  if (error) return <div>Error loading todos</div>;

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">Todos</h3>
      <ul className="space-y-1">
        {todos?.map((todo) => (
          <li key={todo.id} className="flex items-center gap-2">
            <input type="checkbox" checked={todo.completed} readOnly />
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
