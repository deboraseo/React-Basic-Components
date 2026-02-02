import { useState } from "react";
import "./Practice1.css";

function Practice1() {
  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editedId, setEditedId] = useState(null);
  const [newText, setNewText] = useState("");

  const addTodo = (event) => {
    event.preventDefault();
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodoList([...todoList, newTodo]);
    setInputValue("");
  };

  const deleteTodo = (id) => {
    const filteredTodoList = todoList.filter((todo) => todo.id !== id);
    console.log({ filteredTodoList });

    setTodoList(filteredTodoList);
  };

  const editTodo = (id) => {
    const todo = todoList.find((todo) => todo.id === id);
    setNewText(todo.text);
    setEditedId(id);
  };

  const saveTodo = (id) => {
    const editedTodoList = todoList.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo,
    );

    setTodoList(editedTodoList);
    setEditedId(null);
  };

  return (
    <div className="page-wrapper-top">
      <div className="todo-container">
        <h1>Lista de Tarefas</h1>
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Adicionar nova tarefa..."
          className="todo-input"
        />
        <button type="submit" className="btn-add">
          Adicionar
        </button>
      </form>
      <ul>
        {todoList.map((todo) => (
          <li key={todo.id} className="todo-list">
            {editedId === todo.id ? (
              <>
                <input
                  type="text"
                  value={newText}
                  onChange={(event) => setNewText(event.target.value)}
                />
                <button onClick={() => saveTodo(todo.id)}>Salvar</button>
                <button onClick={() => setEditedId(null)}>Cancelar</button>
              </>
            ) : (
              <div className="todo-item">
                <span className="todo-text">{todo.text}</span>
                <button onClick={() => editTodo(todo.id)} className="btn-edit">
                  Editar
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="btn-delete"
                >
                  Remover
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}

export default Practice1;
