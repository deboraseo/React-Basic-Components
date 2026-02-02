import "./Practice2.css";
import { useState } from "react";

function Practice2() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validationRules = {
    name: (value) => {
      if (value.trim() === "") return "Nome é obrigatório";
      if (value.length < 3) return "Nome muito curto";
      return "";
    },
    email: (value) => {
      if (!value.trim()) return "Email é obrigatório";
      if (!/\S+@\S+\.\S+/.test(value)) "Email inválido";
      return "";
    },
    password: (value) => {
      if (!value) return "Senha é obrigatória";
      if (value.length < 6) return "Mínimo 6 caracteres";
      return "";
    },
    confirmPassword: (value) => {
      if (!value) return "Confirme a senha";
      if (value !== formData.password) return "Senhas não coincidem";
      return "";
    },
  };

  const validateField = (name, value) => {
    const validation = validationRules[name](value);
    return validation ? validation : "";
  };

  const handleOnchange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOnBlur = (event) => {
    const { name, value } = event.target;

    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = Object.entries(formData).reduce((acc, [key, value]) => {
      const error = validateField(key, value);

      return error ? { ...acc, [key]: error } : acc;
    }, {});

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);

      console.log("Dados enviados:", formData);

      // Se não tivesse a tela de submitted nem o botão de novo cadastro,
      // limparia o formulário aqui dentro do handleSubmit:
      //
      // setFormData({
      //   name: "",
      //   email: "",
      //   password: "",
      //   confirmPassword: "",
      // });
      // setErrors({});
      // alert("Cadastro realizado com sucesso!");
    } else {
      setErrors(newErrors);
    }
  };

  //Comparação de handlesubmit
  //
  // Object.entries transforma objeto em array de pares [chave, valor]
  // formData = { name: "", email: "", password: "", confirmPassword: "" }
  // Object.entries(formData) retorna:
  // [["name", ""], ["email", ""], ["password", ""], ["confirmPassword", ""]]
  //
  // Comparação dos métodos:
  // Object.keys(formData)     → ["name", "email"]
  // Object.values(formData)   → ["João", "a@b.com"]
  // Object.entries(formData)  → [["name", "João"], ["email", "a@b.com"]]
  //
  // Por que entries? Porque precisa de ambos (chave e valor) no reduce.
  // Com Object.keys, teria que buscar o valor: formData[key] (passo extra)
  // Object.entries já entrega os dois juntos.
  //
  // reduce acumula só os campos com erro em um novo objeto
  // acc = acumulador (começa como {} vazio)
  // [key, value] = desestrutura cada par, ex: ["name", "João"]
  // Se tem erro, adiciona ao acc. Se não, retorna acc sem mudança.
  //
  // const newErrors = Object.entries(formData).reduce((acc, [key, value]) => {
  //   const error = validateField(key, value);
  //   return error ? { ...acc, [key]: error } : acc;
  // }, {});
  //
  // if (Object.keys(newErrors).length === 0) {
  //   console.log("Sucesso!", formData);
  // } else {
  //   setErrors(newErrors);
  // }
  //
  // Versão alternativa com forEach (mais legível):
  //
  // const newErrors = {};
  // Object.keys(formData).forEach((key) => {
  //   const error = validateField(key, formData[key]);
  //   if (error) newErrors[key] = error;
  // });

  if (submitted) {
    return (
      <div className="form-container">
        <div className="success-box">
          <div className="success-icon">✓</div>
          <h2>Cadastro realizado!</h2>
          <p>Bem-vindo, {formData.name}!</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
              });
              setErrors({});
            }}
            className="signup-button"
          >
            Novo Cadastro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h1>Cadastro</h1>
      <p className="subtitle">Os campos serão validados ao sair do campo</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Nome Completo</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Digite seu nome"
            onChange={handleOnchange}
            onBlur={handleOnBlur}
          />

          {errors?.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="seu@email.com"
            onChange={handleOnchange}
            onBlur={handleOnBlur}
          />
          {errors?.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="input-group">
          <label>Senha</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Mínimo 6 caracteres"
            onChange={handleOnchange}
            onBlur={handleOnBlur}
          />
          {errors?.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <div className="input-group">
          <label>Confirmar Senha</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            placeholder="Digite a senha novamente"
            onChange={handleOnchange}
            onBlur={handleOnBlur}
          />
          {errors?.confirmPassword && (
            <span className="error-message">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="signup-button">
          Cadastrar
        </button>
      </form>
    </div>
  );
}

export default Practice2;
