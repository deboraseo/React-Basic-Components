import React from "react";
import "./Example10.css";

// EXERCÍCIO 10: DROPDOWN/SELECT CUSTOMIZADO

const Example10 = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [search, setSearch] = React.useState("");
  const [highlightedIndex, setHighlightedIndex] = React.useState(0);
  const dropdownRef = React.useRef(null);

  const options = [
    { id: 1, value: "react", label: "React", icon: "⚛️" },
    { id: 2, value: "vue", label: "Vue.js", icon: "💚" },
    { id: 3, value: "angular", label: "Angular", icon: "🅰️" },
    { id: 4, value: "svelte", label: "Svelte", icon: "🔥" },
    { id: 5, value: "next", label: "Next.js", icon: "▲" },
    { id: 6, value: "gatsby", label: "Gatsby", icon: "🟣" },
    { id: 7, value: "nuxt", label: "Nuxt.js", icon: "💎" },
  ];

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase()),
  );

  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      setIsOpen(true);
      return;
    }

    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1,
        );
        break;
      case "Enter":
        e.preventDefault();
        if (filteredOptions[highlightedIndex]) {
          selectOption(filteredOptions[highlightedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setSearch("");
        break;
    }
  };

  const selectOption = (option) => {
    setSelected(option);
    setIsOpen(false);
    setSearch("");
    setHighlightedIndex(0);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setSearch("");
      setHighlightedIndex(0);
    }
  };

  return (
    <div className="dropdown-container">
      <h1>Dropdown Customizado</h1>
      <p className="subtitle">Com busca e navegação por teclado</p>

      <div className="dropdown-wrapper" ref={dropdownRef}>
        <div
          className={`dropdown-trigger ${isOpen ? "open" : ""}`}
          onClick={toggleDropdown}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {selected ? (
            <div className="selected-value">
              <span className="option-icon">{selected.icon}</span>
              <span>{selected.label}</span>
            </div>
          ) : (
            <span className="placeholder">Selecione um framework...</span>
          )}
          <span className={`dropdown-arrow ${isOpen ? "open" : ""}`}>▼</span>
        </div>

        {isOpen && (
          <div className="dropdown-menu">
            <div className="dropdown-search">
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="🔍 Buscar..."
                autoFocus
                onKeyDown={handleKeyDown}
              />
            </div>

            <div className="dropdown-options">
              {filteredOptions.length === 0 ? (
                <div className="no-options">Nenhum resultado encontrado</div>
              ) : (
                filteredOptions.map((option, index) => (
                  <div
                    key={option.id}
                    className={`dropdown-option ${
                      selected?.id === option.id ? "selected" : ""
                    } ${highlightedIndex === index ? "highlighted" : ""}`}
                    onClick={() => selectOption(option)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                  >
                    <span className="option-icon">{option.icon}</span>
                    <span>{option.label}</span>
                    {selected?.id === option.id && (
                      <span className="check-icon">✓</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {selected && (
        <div className="selection-info">
          <h3>Você selecionou:</h3>
          <div className="info-card">
            <span className="info-icon">{selected.icon}</span>
            <div>
              <strong>{selected.label}</strong>
              <p>Value: {selected.value}</p>
            </div>
          </div>
          <button
            onClick={() => setSelected(null)}
            className="btn-clear-selection"
          >
            Limpar Seleção
          </button>
        </div>
      )}

      <div className="keyboard-hints">
        <h4>Dicas de teclado:</h4>
        <ul>
          <li>
            <kbd>↓</kbd> / <kbd>↑</kbd> - Navegar opções
          </li>
          <li>
            <kbd>Enter</kbd> - Selecionar
          </li>
          <li>
            <kbd>Esc</kbd> - Fechar
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Example10;
