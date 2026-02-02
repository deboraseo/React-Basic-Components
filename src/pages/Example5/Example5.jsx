import React from "react";
import "./Example5.css";

// EXERCÍCIO 5: MODAL */

const Example5 = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState("default");
  const modalRef = React.useRef(null);

  const openModal = (type = "default") => {
    setModalType(type);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = "unset";
  };

  // Fechar com ESC
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isOpen) {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  // Fechar clicando fora
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeModal();
    }
  };

  // Focus trap
  React.useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      firstElement?.focus();

      const handleTab = (e) => {
        if (e.key === "Tab") {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement?.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement?.focus();
            }
          }
        }
      };

      document.addEventListener("keydown", handleTab);
      return () => document.removeEventListener("keydown", handleTab);
    }
  }, [isOpen]);

  const getModalContent = () => {
    switch (modalType) {
      case "confirm":
        return {
          title: "Confirmar Ação",
          content:
            "Tem certeza que deseja realizar esta ação? Esta operação não pode ser desfeita.",
          showCancel: true,
          confirmText: "Confirmar",
          cancelText: "Cancelar",
        };
      case "alert":
        return {
          title: "⚠️ Atenção",
          content:
            "Esta é uma mensagem de alerta importante. Por favor, leia com atenção antes de prosseguir.",
          showCancel: false,
          confirmText: "Entendi",
        };
      case "form":
        return {
          title: "Cadastro Rápido",
          isForm: true,
        };
      default:
        return {
          title: "Modal de Exemplo",
          content:
            "Este é um modal básico com overlay. Você pode fechá-lo clicando no X, pressionando ESC ou clicando fora do modal.",
          showCancel: false,
          confirmText: "Fechar",
        };
    }
  };

  const modalContent = getModalContent();

  return (
    <div className="modal-demo-container">
      <h1>Demonstração de Modais</h1>
      <p className="subtitle">
        Clique nos botões abaixo para abrir diferentes tipos de modais
      </p>

      <div className="button-group">
        <button
          onClick={() => openModal("default")}
          className="btn btn-primary"
        >
          Modal Padrão
        </button>
        <button
          onClick={() => openModal("confirm")}
          className="btn btn-warning"
        >
          Modal de Confirmação
        </button>
        <button onClick={() => openModal("alert")} className="btn btn-danger">
          Modal de Alerta
        </button>
        <button onClick={() => openModal("form")} className="btn btn-success">
          Modal com Formulário
        </button>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={handleOverlayClick}>
          <div className="modal-content" ref={modalRef}>
            <button
              className="modal-close"
              onClick={closeModal}
              aria-label="Fechar modal"
            >
              ×
            </button>

            <div className="modal-header">
              <h2>{modalContent.title}</h2>
            </div>

            <div className="modal-body">
              {modalContent.isForm ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Formulário enviado!");
                    closeModal();
                  }}
                >
                  <div className="form-group">
                    <label htmlFor="name">Nome:</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Mensagem:</label>
                    <textarea
                      id="message"
                      rows="4"
                      placeholder="Sua mensagem"
                      required
                    ></textarea>
                  </div>
                  <div className="modal-actions">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-secondary"
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="btn-primary">
                      Enviar
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <p>{modalContent.content}</p>
                  <div className="modal-actions">
                    {modalContent.showCancel && (
                      <button onClick={closeModal} className="btn-secondary">
                        {modalContent.cancelText}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        alert("Ação confirmada!");
                        closeModal();
                      }}
                      className="btn-primary"
                    >
                      {modalContent.confirmText}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Example5;
