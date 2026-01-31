import { useTodoContext } from "../lib/hooks";

const Counter = () => {
  const { lists } = useTodoContext();

  return (
    <div>
      <span>
        <b>{lists.filter((list) => list.isComplete).length}</b> / {lists.length}
        completed
      </span>
    </div>
  );
};

export default Counter;
