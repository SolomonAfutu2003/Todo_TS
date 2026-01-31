import { createContext } from "react";
import type { Todo } from "../lib/Types";

type TTodoContext = {
    lists: Todo[];
    handleSubmit: (todo: string) => void;
    handleToggle: (id: number) => void;
    handleDelete: (id: number) => void;
};

export const TodoContext = createContext<TTodoContext | null>(null);