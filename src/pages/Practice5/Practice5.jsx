import { useState } from "react";

import "./Practice5.css";

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__card">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
};

function Practice5() {
  const [modalType, setModalType] = useState(null);

  const openModal = (type) => {
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setModalType(null);
    }
  });

  // para usar com map
  // const buttons = [
  //   { type: "basic", label: "Modal Padrão" },
  //   { type: "confirm", label: "Modal de Confirmação" },
  //   { type: "alert", label: "Modal de Alerta" },
  //   { type: "form", label: "Modal com Formulário" },
  // ];

  return (
    <>
      <div className="modal-demo">
        <h1>Demonstração de Modais</h1>
        <p>Clique nos botões abaixo para abrir diferentes tipos de modais</p>

        <div className="modal-demo__buttons">
          {/* se quiser simplificar com map */}
          {/* {buttons.map(({ type, label }) => (
            <button
              key={type}
              className={`modal-demo__button modal-demo__button--${type}`}
              onClick={() => openModal(type)}
            >
              {label}
            </button>
          ))} */}

          <button
            className="modal-demo__button modal-demo__button--basic"
            onClick={() => openModal("basic")}
          >
            Modal Padrão
          </button>
          <button
            className="modal-demo__button modal-demo__button--confirm"
            onClick={() => openModal("confirm")}
          >
            Modal de Confirmação
          </button>
          <button
            className="modal-demo__button modal-demo__button--alert"
            onClick={() => openModal("alert")}
          >
            Modal de Alerta
          </button>
          <button
            className="modal-demo__button modal-demo__button--form"
            onClick={() => openModal("form")}
          >
            Modal com Formulário
          </button>
        </div>
      </div>

      {/* Modais */}
      <Modal
        isOpen={modalType === "basic"}
        onClose={closeModal}
        title="Modal de Exemplo"
      >
        <p>
          Este é um modal básico com overlay. Você pode fechá-lo clicando no X,
          pressionando ESC ou clicando fora do modal.
        </p>
        <button className="modal__button" onClick={closeModal}>
          Fechar
        </button>
      </Modal>

      <Modal
        isOpen={modalType === "confirm"}
        onClose={closeModal}
        title="Confirmar Ação"
      >
        <p>
          Tem certeza que deseja realizar esta ação? Esta operação não pode ser
          desfeita.
        </p>
        <div className="modal__actions">
          <button
            className="modal__button modal__button--cancel"
            onClick={closeModal}
          >
            Cancelar
          </button>
          <button
            className="modal__button modal__button--confirm"
            onClick={() => alert("Confirmado!")}
          >
            Confirmar
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "alert"}
        onClose={closeModal}
        title="Modal de Alerta"
      >
        <p>
          Este é um modal básico com overlay. Você pode fechá-lo clicando no X,
          pressionando ESC ou clicando fora do modal.
        </p>
        <button
          className="modal__button modal__button--danger"
          onClick={closeModal}
        >
          Fechar
        </button>
      </Modal>

      <Modal
        isOpen={modalType === "form"}
        onClose={closeModal}
        title="Modal com Formulário"
      >
        <p>
          Este é um modal básico com overlay. Você pode fechá-lo clicando no X,
          pressionando ESC ou clicando fora do modal.
        </p>
        <button className="modal__button" onClick={closeModal}>
          Fechar
        </button>
      </Modal>

      {/* Modais sem componente reutilizavel */}
      {/* {modalType && <div className="modal-overlay" onClick={closeModal}></div>}

      {modalType === "basic" && <div className="modal-card">...</div>}

      {modalType === "confirm" && <div className="modal-card">...</div>}

      {modalType === "alert" && <div className="modal-card">...</div>}

      {modalType === "form" && <div className="modal-card">...</div>} */}
    </>
  );
}

export default Practice5;
