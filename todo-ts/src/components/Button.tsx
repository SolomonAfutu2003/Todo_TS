type buttonProp = {
  text: string;
};

const Button = ({ text }: buttonProp) => {
  return (
    <button className="h-10 bg-amber-800 text-white w-full cursor-pointer">
      {text}
    </button>
  );
};

export default Button;
