import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const currentPageRef = useRef(1);

  const fetchCharacters = async (page) => {
    try {
      const res = await fetch(
        `https://rickandmortyapi.com/api/character?page=${page}`
      );
      const data = await res.json();
      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (error) {
      console.error("Error fetching characters:", error);
    }
  };

  useEffect(() => {
    fetchCharacters(currentPageRef.current);
  }, []);

  const handlePageChange = (page) => {
    currentPageRef.current = page;
    fetchCharacters(page);
  };

  return (
    <div className="App">
      <h1>Rick & Morty Characters</h1>
      <div className="character-grid">
        {characters.map((char) => (
          <div key={char.id} className="character-card">
            <img src={char.image} alt={char.name} />
            <h3>{char.name}</h3>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            style={{
              backgroundColor:
                page === currentPageRef.current ? "#4CAF50" : "#f1f1f1",
              color: page === currentPageRef.current ? "white" : "black",
              margin: "3px",
              padding: "5px 10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
