import React, { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error(err));
  }, []);

  const totalPages = Math.ceil(todos.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTodos = todos.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => {
    if(currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if(currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Todos Pagination</h1>
      <ul>
        {currentTodos.map(todo => (
          <li key={todo.id}>
            #{todo.id} - {todo.title} {todo.completed ? "(Completed)" : ""}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 20 }}>
        <button onClick={handlePrev} disabled={currentPage === 1}>Previous</button>
        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                margin: 5,
                backgroundColor: page === currentPage ? "lightgreen" : "white ",
                color: page === currentPage ? "white" : "black",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              {page}
            </button>
          );
        })}
        <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
      </div>
    </div>
  );
}

export default App;
