import React, { useEffect, useState } from "react";
import type { Todo } from "../lib/Types";
import { TodoContext } from "./TodoContext";

type TodoContextProviderProps = {
  children: React.ReactNode;
};

const getInitialValue = () => {
  const savedTodo = localStorage.getItem("todo");
  if (savedTodo) {
    return JSON.parse(savedTodo);
  } else {
    return [];
  }
};

export const TodoContextProvider = ({ children }: TodoContextProviderProps) => {
  const [lists, setLists] = useState<Todo[]>(getInitialValue);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(lists));
  }, [lists]);

  const handleSubmit = (todo: string) => {
    if (lists.length >= 3) {
      alert("Can't add more");
      return;
    } else {
      const newId =
        lists.length > 0 ? Math.max(...lists.map((list) => list.id)) + 1 : 1;

      setLists((prev) => {
        return [
          ...prev,
          {
            id: newId,
            task: todo,
            isComplete: false,
          },
        ];
      });
    }
  };

  const handleToggle = (id: number) => {
    setLists((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isComplete: !item.isComplete } : item
      )
    );
  };

  const handleDelete = (id: number) => {
    setLists((prev) => prev.filter((list) => list.id !== id));
  };

  return (
    <TodoContext.Provider
      value={{ handleSubmit, handleToggle, handleDelete, lists }}
    >
      {children}
    </TodoContext.Provider>
  );
};
