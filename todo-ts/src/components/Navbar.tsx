import Counter from "./Counter";
import Logo from "./Logo";

const Navbar = () => {
  return (
    <header className="bg-[#fbf5ed] col-[1/3] row-[1/2] flex justify-between items-center p-3">
      <Logo />

      <Counter />
    </header>
  );
};

export default Navbar;
