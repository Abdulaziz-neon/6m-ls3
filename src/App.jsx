import React, { useState } from "react";

export default function TodoApp() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAdd = () => {
    if (!name.trim() || !surname.trim()) return;

    if (editIndex !== null) {
      const updatedTodos = todos.map((todo, index) =>
        index === editIndex ? { name, surname } : todo
      );
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, { name, surname }]);
    }

    setName("");
    setSurname("");
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setName(todos[index].name);
    setSurname(todos[index].surname);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-500 text-white p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Name"
          className="p-2 rounded text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Surname"
          className="p-2 rounded text-black"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-700 px-4 py-2 rounded"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="w-full max-w-md">
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white text-black p-3 rounded mb-2"
          >
            <span>
              {todo.name} {todo.surname}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                className="bg-yellow-400 px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 px-2 py-1 rounded text-white"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
