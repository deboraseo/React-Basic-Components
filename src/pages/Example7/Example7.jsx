import React from "react";
import "./Example7.css";

// EXERCÍCIO 7: COUNTER COM MÚLTIPLAS FUNCIONALIDADES

const Example7 = () => {
  const [count, setCount] = React.useState(0);
  const [step, setStep] = React.useState(1);
  const [min, setMin] = React.useState(-10);
  const [max, setMax] = React.useState(10);
  const [history, setHistory] = React.useState([0]);
  const [showHistory, setShowHistory] = React.useState(false);

  const addToHistory = (value) => {
    setHistory((prev) => [...prev, value].slice(-10)); // Mantém apenas os últimos 10
  };

  const increment = () => {
    setCount((prev) => {
      const newValue = Math.min(prev + step, max);
      addToHistory(newValue);
      return newValue;
    });
  };

  const decrement = () => {
    setCount((prev) => {
      const newValue = Math.max(prev - step, min);
      addToHistory(newValue);
      return newValue;
    });
  };

  const reset = () => {
    setCount(0);
    addToHistory(0);
  };

  const setToMin = () => {
    setCount(min);
    addToHistory(min);
  };

  const setToMax = () => {
    setCount(max);
    addToHistory(max);
  };

  const isAtMin = count <= min;
  const isAtMax = count >= max;

  const getCountColor = () => {
    if (count === 0) return "#666";
    if (count > 0) return "#4caf50";
    return "#f44336";
  };

  return (
    <div className="counter-container">
      <h1>Contador Avançado</h1>

      <div className="counter-display" style={{ color: getCountColor() }}>
        {count}
      </div>

      <div className="counter-controls">
        <button
          onClick={decrement}
          disabled={isAtMin}
          className="btn btn-decrement"
        >
          − {step}
        </button>

        <button onClick={reset} className="btn btn-reset">
          Reset
        </button>

        <button
          onClick={increment}
          disabled={isAtMax}
          className="btn btn-increment"
        >
          + {step}
        </button>
      </div>

      <div className="quick-actions">
        <button onClick={setToMin} disabled={isAtMin} className="btn-quick">
          Ir para Mínimo ({min})
        </button>
        <button onClick={setToMax} disabled={isAtMax} className="btn-quick">
          Ir para Máximo ({max})
        </button>
      </div>

      <div className="settings">
        <h3>Configurações</h3>

        <div className="settings-grid">
          <div className="setting-item">
            <label htmlFor="step">Incremento:</label>
            <input
              type="number"
              id="step"
              value={step}
              onChange={(e) => setStep(Number(e.target.value) || 1)}
              min="1"
              max="100"
            />
          </div>

          <div className="setting-item">
            <label htmlFor="min">Mínimo:</label>
            <input
              type="number"
              id="min"
              value={min}
              onChange={(e) => {
                const newMin = Number(e.target.value);
                setMin(newMin);
                if (count < newMin) setCount(newMin);
              }}
            />
          </div>

          <div className="setting-item">
            <label htmlFor="max">Máximo:</label>
            <input
              type="number"
              id="max"
              value={max}
              onChange={(e) => {
                const newMax = Number(e.target.value);
                setMax(newMax);
                if (count > newMax) setCount(newMax);
              }}
            />
          </div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-label">
          <span>Progresso: {min}</span>
          <span>{max}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((count - min) / (max - min)) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="history-section">
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="btn-history-toggle"
        >
          {showHistory ? "📊 Ocultar" : "📊 Mostrar"} Histórico
        </button>

        {showHistory && (
          <div className="history-list">
            <h4>Últimos {history.length} valores:</h4>
            <div className="history-items">
              {history.map((value, index) => (
                <span
                  key={index}
                  className={`history-item ${value === count ? "current" : ""}`}
                >
                  {value}
                </span>
              ))}
            </div>
            <button
              onClick={() => setHistory([count])}
              className="btn-clear-history"
            >
              Limpar Histórico
            </button>
          </div>
        )}
      </div>

      <div className="stats">
        <div className="stat-box">
          <span className="stat-label">Status:</span>
          <span className="stat-value">
            {isAtMin ? "No Mínimo" : isAtMax ? "No Máximo" : "Normal"}
          </span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Margem:</span>
          <span className="stat-value">
            {count - min} de {max - min}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Example7;
