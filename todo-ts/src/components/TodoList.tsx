import DeleteButton from "./DeleteButton";
import { useTodoContext } from "../lib/hooks";

const TodoList = () => {
  const { lists, handleToggle, handleDelete } = useTodoContext();

  const toggleList = (id: number) => {
    handleToggle(id);
  };

  const deleteTodo = (id: number) => {
    handleDelete(id);
  };

  return (
    <ul>
      {lists.length === 0 && (
        <p className="flex justify-center items-center h-full"> Empty </p>
      )}
      {lists.map((list) => (
        <li
          key={list.id}
          onClick={() => {
            toggleList(list.id);
          }}
          className="flex justify-between items-center px-4 py-2 border-b "
        >
          <p className={`${list.isComplete ? "line-through" : ""}`}>
            {list.task}
          </p>
          <DeleteButton onDelete={() => deleteTodo(list.id)} />
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
