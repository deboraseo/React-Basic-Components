import React from "react";
import "./Example8.css";

// EXERCÍCIO 8: FETCH DE API COM LOADING/ERROR

const Example8 = () => {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [page, setPage] = React.useState(1);

  const fetchUsers = async (retryCount = 0) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=3`,
      );

      if (!response.ok) {
        throw new Error("Falha ao carregar dados");
      }

      const data = await response.json();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.message);

      // Auto-retry até 2 vezes
      if (retryCount < 2) {
        console.log(`Tentando novamente... (${retryCount + 1}/2)`);
        setTimeout(() => fetchUsers(retryCount + 1), 2000);
      }
    }
  };

  React.useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleRetry = () => {
    fetchUsers();
  };

  const handleNextPage = () => {
    setPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(1, prev - 1));
  };

  if (loading) {
    return (
      <div className="api-container">
        <h1>Lista de Usuários</h1>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Carregando usuários...</p>
          <div className="skeleton-list">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-avatar"></div>
                <div className="skeleton-content">
                  <div className="skeleton-line skeleton-line-1"></div>
                  <div className="skeleton-line skeleton-line-2"></div>
                  <div className="skeleton-line skeleton-line-3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="api-container">
        <h1>Lista de Usuários</h1>
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Erro ao carregar dados</h2>
          <p>{error}</p>
          <button onClick={handleRetry} className="btn-retry">
            🔄 Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="api-container">
      <h1>Lista de Usuários</h1>
      <p className="subtitle">Dados da API JSONPlaceholder</p>

      <div className="users-list">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">{user.name.charAt(0)}</div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <p className="user-username">@{user.username}</p>
              <div className="user-details">
                <div className="detail-item">
                  <span className="detail-icon">📧</span>
                  <span>{user.email}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📱</span>
                  <span>{user.phone}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">🌐</span>
                  <span>{user.website}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">🏢</span>
                  <span>{user.company.name}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className="btn-page"
        >
          ← Anterior
        </button>
        <span className="page-indicator">Página {page}</span>
        <button onClick={handleNextPage} className="btn-page">
          Próxima →
        </button>
      </div>

      <button onClick={handleRetry} className="btn-refresh">
        🔄 Atualizar Dados
      </button>
    </div>
  );
};

export default Example8;
