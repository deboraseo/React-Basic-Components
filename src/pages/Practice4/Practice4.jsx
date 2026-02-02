import { useState } from "react";
import "./Practice4.css";

// EXERCÍCIO 4: ACCORDION/COLLAPSE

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

const Practice4 = () => {
  const [openItems, setOpenItems] = useState([]);
  const [singleMode, setSingleMode] = useState(true);

  const toggleItem = (id) => {
    const isOpen = openItems.includes(id);

    if (isOpen) {
      // para single mode o resultado vai ser array vazio []
      setOpenItems(openItems.filter((itemId) => itemId !== id));
      return;
    }

    if (singleMode) {
      setOpenItems([id]);
    } else {
      setOpenItems([...openItems, id]);
    }
  };

  const isItemOpen = (id) => openItems.includes(id);

  const openAll = () => setOpenItems(accordionData.map((item) => item.id));

  const closeAll = () => setOpenItems([]);

  return (
    <div className="accordion-container">
      <h1>FAQ - Perguntas Frequentes</h1>

      <div className="buttons-container">
        <button onClick={() => setSingleMode(true)}>Modo único</button>
        <button onClick={() => setSingleMode(false)}>Modo Múltiplo</button>
        <button onClick={openAll}>Abrir todos</button>
        <button onClick={closeAll}>Fechar todos</button>
      </div>

      <ul className="accordion-list">
        {accordionData.map((item) => (
          <li
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="accordion-item"
          >
            <h3>{item.title}</h3>
            {isItemOpen(item.id) && <p>{item.content}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Practice4;
