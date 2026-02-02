import React from "react";
import "./Example3.css";

// EXERCÍCIO 3: SEARCH/FILTER DE LISTA COM HIGHLIGHT

const Example3 = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");

  const items = [
    {
      id: 1,
      name: "React.js",
      category: "Framework",
      description: "Biblioteca JavaScript para interfaces",
    },
    {
      id: 2,
      name: "Vue.js",
      category: "Framework",
      description: "Framework progressivo para UI",
    },
    {
      id: 3,
      name: "Angular",
      category: "Framework",
      description: "Plataforma de desenvolvimento web",
    },
    {
      id: 4,
      name: "Node.js",
      category: "Runtime",
      description: "Ambiente de execução JavaScript",
    },
    {
      id: 5,
      name: "Express",
      category: "Backend",
      description: "Framework web para Node.js",
    },
    {
      id: 6,
      name: "MongoDB",
      category: "Database",
      description: "Banco de dados NoSQL",
    },
    {
      id: 7,
      name: "PostgreSQL",
      category: "Database",
      description: "Banco de dados relacional",
    },
    {
      id: 8,
      name: "TypeScript",
      category: "Language",
      description: "Superset tipado do JavaScript",
    },
    {
      id: 9,
      name: "Next.js",
      category: "Framework",
      description: "Framework React para produção",
    },
    {
      id: 10,
      name: "Tailwind CSS",
      category: "Styling",
      description: "Framework CSS utility-first",
    },
  ];

  // Debounce effect
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;

    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? <mark key={index}>{part}</mark> : part,
    );
  };

  const filteredItems = items.filter((item) => {
    const searchLower = debouncedSearch.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchLower) ||
      item.category.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="page-wrapper-top">
      <div className="search-container">
        <h1>Busca de Tecnologias</h1>

      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nome, categoria ou descrição..."
          className="search-input"
        />
        {searchTerm && <button className="clear-btn" onClick={() => setSearchTerm("")}>✕</button>}
      </div>

      <div className="search-info">
        {debouncedSearch ? (
          <p>
            Encontrados {filteredItems.length} resultados para "
            {debouncedSearch}"
          </p>
        ) : (
          <p>Mostrando {items.length} itens</p>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="no-results">
          <p>😕 Nenhum resultado encontrado</p>
          <small>Tente buscar por outro termo</small>
        </div>
      ) : (
        <div className="items-list">
          {filteredItems.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-header">
                <h3>{highlightText(item.name, debouncedSearch)}</h3>
                <span className="item-category">
                  {highlightText(item.category, debouncedSearch)}
                </span>
              </div>
              <p className="item-description">
                {highlightText(item.description, debouncedSearch)}
              </p>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};

export default Example3;
