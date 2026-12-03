"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Lab6Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");

  const findAll = async () => setTodos(await client.findAllTodos());
  const findCompleted = async () => setTodos(await client.findCompletedTodos());
  const create = async () => {
    const todo = await client.createTodo({ title });
    setTodos([...todos, todo]);
  };
  const toggle = async (todo: Todo) => {
    const updated = { ...todo, completed: !todo.completed };
    await client.updateTodo(updated);
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };
  const remove = async (todoId: string) => {
    await client.deleteTodo(todoId);
    setTodos(todos.filter((t) => t._id !== todoId));
  };

  useEffect(() => {
    findAll();
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={findAll}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
          Find all
        </button>
        <button
          type="button"
          onClick={findCompleted}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
          Find completed
        </button>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Todo title"
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button
          type="button"
          onClick={create}
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
        >
          Create
        </button>
      </div>
      <ul className="m-0 max-w-lg list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1"
          >
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
              <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            </label>
            <button
              type="button"
              onClick={() => remove(todo._id)}
              className="rounded bg-red-600 px-2 py-0.5 text-sm text-white"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
