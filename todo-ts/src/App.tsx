import "./App.css";
import SideBar from "./components/SideBar";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import TodoList from "./components/TodoList";
;

function App() {
  
  return (
    <div className="min-h-screen bg-[#f1d4b3] flex flex-col justify-center items-center">
      <h1 className="text-[120px] font-bold text-black/10 uppercase text-center absolute top-1">
        Todo App
      </h1>

      <main className="w-[80%] h-125 relative bg-white grid grid-cols-[7fr_4fr] grid-rows-[56px_1fr]">
        <Navbar  />

        <TodoList />

        <SideBar />
      </main>
      <Footer />
    </div>
  );
}

export default App;
