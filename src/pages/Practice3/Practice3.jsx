import { useEffect, useState } from "react";
import "./Practice3.css";

function Practice3() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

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

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const filteredItems = items.filter((item) => {
    const debouncedLower = debouncedQuery.toLowerCase();

    return (
      item.name.toLowerCase().includes(debouncedLower) ||
      item.description.toLowerCase().includes(debouncedLower)
    );
  });

  return (
    <div className="practice-page">
      <h1>Busca de Tecnologias</h1>
      <input
        type="text"
        value={query}
        placeholder="Busca por nome, categoria ou descrição.."
        onChange={(event) => setQuery(event.target.value)}
      />
      {query && (
        <button onClick={() => setQuery("")} className="clear-btn">
          ✕
        </button>
      )}

      {/* debouncedQuery verifica se o usuário está buscando algo:
          - no início é "" (falsy) -> mostra "Mostrando 10 itens" (todos)
          - "react" (truthy) -> mostra "2 itens encontrados"
          - "xyz" (truthy) -> mostra "0 itens encontrados"
          Não usar filteredItems.length aqui, pois query vazia retorna todos os itens */}

      {debouncedQuery ? (
        <p className="search-info">{filteredItems.length} itens encontrados</p>
      ) : (
        <p className="search-info">Mostrando {items.length} itens</p>
      )}

      <div className="items-container">
        {filteredItems.length === 0 ? (
          <p>Nenhum item encontrado</p>
        ) : (
          filteredItems.map((item) => (
            <div className="item">
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <span>{item.category}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Practice3;
