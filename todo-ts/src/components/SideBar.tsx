import AddTodoForm from "./AddTodoForm";

const SideBar = () => {
  return (
    <section className="col-[2/3] row-[2/3] border-l-2 border-amber-300/15 px-4 pt-3">
      <AddTodoForm  />
    </section>
  );
};

export default SideBar;
