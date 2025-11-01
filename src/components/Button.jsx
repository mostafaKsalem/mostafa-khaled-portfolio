function Button({ title, width, onClick }) {
  return (
    <button
      className={`h-10 ${
        width ? width : "w-28 "
      } px-4 bg-primary font-semibold rounded-xl hover:bg-primary/70 hover:scale-105 transition-all duration-500 cursor-pointer mt-4`}
     
    >
      {title}
    </button>
  );
}

export default Button;
