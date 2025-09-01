import { useEffect, useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";

const Home = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  console.log(todos);

  const submitHandler = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    setText(text);
    setTodos([...todos, text]);
    setText("");
  };

  const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  return (
    <div className="bg-black min-h-screen flex justify-center items-center ">
      <div className="bg-white p-8 rounded-lg h-screen">
        <h1 className="text-2xl font-bold mb-6 text-center bg-slate-300 py-2 rounded-lg ">
          My Todos
        </h1>
        <div>
          <form onSubmit={submitHandler} className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              id="input"
              type="text"
              placeholder="Type Todo"
              className="outline-none border-b border-b-slate-400 border-r border-r-slate-400 border-l border-l-slate-400 rounded-xl shadow-md px-4 py-2"
            />
            <button
              type="submit"
              className="bg-black cursor-pointer text-white text-lg font-medium px-3 py-2 rounded-xl hover:text-black hover:bg-white border border-black hover:border hover:border-black transition duration-300">
              Add Todo
            </button>
          </form>
        </div>
        <div className="mt-10">
          {todos.length > 0 ? (
            todos.map((todo, index) => (
              <div
                key={index}
                className="flex justify-between items-center mt-2  border border-slate-300 px-3 py-3 rounded-lg shadow-md">
                <p className=" ">{todo}</p>
                <span
                  className="cursor-pointer text-red-600"
                  onClick={() => {
                    deleteTodo(index);
                  }}>
                  <FaRegTrashAlt />
                </span>
              </div>
            ))
          ) : (
            <p className=" mt-5 pb-1 border-b border-b-slate-300">
              No todos Yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
