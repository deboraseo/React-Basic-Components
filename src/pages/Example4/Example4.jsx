import React from "react";
import "./Example4.css";

// EXERCÍCIO 4: ACCORDION/COLLAPSE

const Example4 = () => {
  const [openItems, setOpenItems] = React.useState([]);
  const [singleMode, setSingleMode] = React.useState(true);

  const accordionData = [
    {
      id: 1,
      title: "O que é React?",
      content:
        "React é uma biblioteca JavaScript para construir interfaces de usuário. Foi criado pelo Facebook e é mantido pela comunidade open-source. React permite criar componentes reutilizáveis e gerenciar o estado da aplicação de forma eficiente.",
    },
    {
      id: 2,
      title: "Por que usar React?",
      content:
        "React oferece diversas vantagens: componentes reutilizáveis, Virtual DOM para performance otimizada, ecossistema rico com ferramentas e bibliotecas, grande comunidade de desenvolvedores, e suporte do Facebook para manutenção de longo prazo.",
    },
    {
      id: 3,
      title: "O que são Hooks?",
      content:
        "Hooks são funções especiais que permitem usar recursos do React em componentes funcionais. Os principais hooks são useState (para estado), useEffect (para efeitos colaterais), useContext (para contexto), useRef (para referências), e muitos outros.",
    },
    {
      id: 4,
      title: "Como funciona o Virtual DOM?",
      content:
        "O Virtual DOM é uma representação em memória do DOM real. Quando o estado muda, o React cria uma nova árvore virtual, compara com a anterior (diff), e atualiza apenas as partes necessárias do DOM real. Isso torna as atualizações muito mais eficientes.",
    },
    {
      id: 5,
      title: "O que é JSX?",
      content:
        "JSX é uma extensão de sintaxe para JavaScript que permite escrever código que parece HTML dentro do JavaScript. É transpilado para chamadas React.createElement(). JSX torna o código mais legível e expressivo ao criar componentes React.",
    },
  ];

  const toggleItem = (id) => {
    if (singleMode) {
      // Modo single: apenas um item aberto por vez
      setOpenItems(openItems.includes(id) ? [] : [id]);
    } else {
      // Modo múltiplo: vários itens podem estar abertos
      setOpenItems((prev) =>
        prev.includes(id)
          ? prev.filter((itemId) => itemId !== id)
          : [...prev, id],
      );
    }
  };

  const isOpen = (id) => openItems.includes(id);

  const openAll = () => {
    setOpenItems(accordionData.map((item) => item.id));
  };

  const closeAll = () => {
    setOpenItems([]);
  };

  return (
    <div className="page-wrapper-top">
      <div className="accordion-container">
        <h1>FAQ - Perguntas Frequentes</h1>

      <div className="controls">
        <div className="mode-toggle">
          <label>
            <input
              type="checkbox"
              checked={singleMode}
              onChange={(e) => {
                setSingleMode(e.target.checked);
                if (e.target.checked && openItems.length > 1) {
                  setOpenItems([openItems[0]]);
                }
              }}
            />
            Modo único (apenas uma seção aberta)
          </label>
        </div>

        {!singleMode && (
          <div className="bulk-actions">
            <button onClick={openAll}>Abrir Todas</button>
            <button onClick={closeAll}>Fechar Todas</button>
          </div>
        )}
      </div>

      <div className="accordion">
        {accordionData.map((item) => (
          <div
            key={item.id}
            className={`accordion-item ${isOpen(item.id) ? "open" : ""}`}
          >
            <button
              className="accordion-header"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen(item.id)}
            >
              <span className="accordion-title">{item.title}</span>
              <span className="accordion-icon">
                {isOpen(item.id) ? "−" : "+"}
              </span>
            </button>

            <div className="accordion-content-wrapper">
              <div className="accordion-content">{item.content}</div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default Example4;
