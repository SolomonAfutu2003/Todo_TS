import React, { useState } from "react";
import Button from "./Button";
import { useTodoContext } from "../lib/hooks";

const AddTodoForm = () => {
  const [todo, setTodo] = useState("");
  const { handleSubmit } = useTodoContext();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodo(e.target.value);
    console.log(todo);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(todo);
    setTodo("");
  };
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <h2 className="text-2xl"> Add a Todo</h2>
      <input
        className="border border-amber-800 outline-none px-2 py-1 block w-full"
        type="text"
        name=""
        id=""
        value={todo}
        onChange={handleInput}
        placeholder="Add something"
      />
      <Button text="Add" />
    </form>
  );
};

export default AddTodoForm;
