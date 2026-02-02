import React from "react";
import "./Example6.css";

// EXERCÍCIO 6: TABS COMPONENT

const Example6 = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  const tabsData = [
    {
      id: 0,
      label: "Sobre",
      icon: "📖",
      content: (
        <div>
          <h3>Sobre React</h3>
          <p>
            React é uma biblioteca JavaScript declarativa, eficiente e flexível
            para criar interfaces de usuário. Ela permite compor UIs complexas a
            partir de pequenos pedaços de código isolados chamados
            "componentes".
          </p>
          <p>
            React foi criado por Jordan Walke, um engenheiro de software do
            Facebook, e foi lançado inicialmente em 2013.
          </p>
        </div>
      ),
    },
    {
      id: 1,
      label: "Características",
      icon: "⚡",
      content: (
        <div>
          <h3>Principais Características</h3>
          <ul>
            <li>
              <strong>Componentes:</strong> Blocos de construção reutilizáveis
            </li>
            <li>
              <strong>JSX:</strong> Sintaxe que combina JavaScript e HTML
            </li>
            <li>
              <strong>Virtual DOM:</strong> Melhora a performance de
              atualizações
            </li>
            <li>
              <strong>Unidirecional:</strong> Fluxo de dados previsível
            </li>
            <li>
              <strong>Hooks:</strong> Compartilha lógica entre componentes
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 2,
      label: "Hooks",
      icon: "🎣",
      content: (
        <div>
          <h3>React Hooks</h3>
          <p>
            Hooks são funções que permitem usar estado e outros recursos do
            React sem escrever uma classe.
          </p>
          <ul>
            <li>
              <code>useState</code> - Gerencia estado local
            </li>
            <li>
              <code>useEffect</code> - Executa efeitos colaterais
            </li>
            <li>
              <code>useContext</code> - Acessa o contexto
            </li>
            <li>
              <code>useRef</code> - Cria referências mutáveis
            </li>
            <li>
              <code>useMemo</code> - Memoriza valores calculados
            </li>
            <li>
              <code>useCallback</code> - Memoriza funções
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 3,
      label: "Recursos",
      icon: "🔗",
      content: (
        <div>
          <h3>Recursos e Links</h3>
          <div className="resources-grid">
            <div className="resource-card">
              <h4>Documentação Oficial</h4>
              <p>Aprenda React com a documentação oficial completa</p>
            </div>
            <div className="resource-card">
              <h4>React DevTools</h4>
              <p>Extensão de navegador para debug de aplicações React</p>
            </div>
            <div className="resource-card">
              <h4>Create React App</h4>
              <p>Ferramenta oficial para iniciar projetos React</p>
            </div>
            <div className="resource-card">
              <h4>Comunidade</h4>
              <p>Junte-se à comunidade global de desenvolvedores React</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const handleKeyDown = (e, tabId) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextTab = (tabId + 1) % tabsData.length;
      setActiveTab(nextTab);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevTab = (tabId - 1 + tabsData.length) % tabsData.length;
      setActiveTab(prevTab);
    }
  };

  return (
    <div className="tabs-container">
      <h1>Componente de Abas</h1>
      <p className="subtitle">
        Navegue usando as abas ou use as setas do teclado
      </p>

      <div className="tabs">
        <div className="tabs-header" role="tablist">
          {tabsData.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              className={`tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, tab.id)}
              tabIndex={activeTab === tab.id ? 0 : -1}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
          <div
            className="tab-indicator"
            style={{
              transform: `translateX(${activeTab * 100}%)`,
              width: `${100 / tabsData.length}%`,
            }}
          />
        </div>

        <div className="tabs-content">
          {tabsData.map((tab) => (
            <div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              className={`tab-panel ${activeTab === tab.id ? "active" : ""}`}
              hidden={activeTab !== tab.id}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Example6;
