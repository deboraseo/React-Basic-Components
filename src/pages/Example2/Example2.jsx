// EXERCÍCIO 2C: FORMULÁRIO COM VALIDAÇÃO ONBLUR (ao sair do campo)
import React from "react";
import "./Example2.css";

const FormWithBlur = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = React.useState({});
  const [touched, setTouched] = React.useState({}); // Controla quais campos foram tocados
  const [submitted, setSubmitted] = React.useState(false);

  // Regras de validação (moderna e declarativa)
  const validationRules = {
    name: (value) => {
      if (!value.trim()) return "Nome é obrigatório";
      if (value.length < 3) return "Nome muito curto";
      return "";
    },
    email: (value) => {
      if (!value.trim()) return "Email é obrigatório";
      if (!/\S+@\S+\.\S+/.test(value)) return "Email inválido";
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

  // Validação de um campo específico
  const validateField = (name, value) => {
    const validator = validationRules[name];
    return validator ? validator(value) : "";
  };

  // Ao digitar: apenas atualiza o valor
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Ao sair do campo: valida e mostra erro
  const handleBlur = (e) => {
    const { name, value } = e.target;

    // Marca o campo como "tocado"
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Valida o campo
    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    // Se mudar a senha, revalida o confirmPassword se já foi tocado
    if (name === "password" && touched.confirmPassword) {
      const confirmError = validateField(
        "confirmPassword",
        formData.confirmPassword,
      );
      setErrors((prev) => ({
        ...prev,
        confirmPassword: confirmError,
      }));
    }
  };

  // Ao submeter: valida tudo
  const handleSubmit = (e) => {
    e.preventDefault();

    // Valida todos os campos
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    // Marca todos como tocados
    const allTouched = {
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    };
    setTouched(allTouched);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log("Dados enviados:", formData);
    } else {
      setErrors(newErrors);
    }
  };

  if (submitted) {
    return (
      <div className="page-wrapper">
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
              setTouched({});
            }}
            className="btn"
          >
            Novo Cadastro
          </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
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
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Digite seu nome"
            className={errors.name && touched.name ? "input-error" : ""}
          />
          {errors.name && touched.name && (
            <span className="error">⚠️ {errors.name}</span>
          )}
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="seu@email.com"
            className={errors.email && touched.email ? "input-error" : ""}
          />
          {errors.email && touched.email && (
            <span className="error">⚠️ {errors.email}</span>
          )}
        </div>

        <div className="input-group">
          <label>Senha</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Mínimo 6 caracteres"
            className={errors.password && touched.password ? "input-error" : ""}
          />
          {errors.password && touched.password && (
            <span className="error">⚠️ {errors.password}</span>
          )}
        </div>

        <div className="input-group">
          <label>Confirmar Senha</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Digite a senha novamente"
            className={
              errors.confirmPassword && touched.confirmPassword
                ? "input-error"
                : ""
            }
          />
          {errors.confirmPassword && touched.confirmPassword && (
            <span className="error">⚠️ {errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Cadastrar
        </button>
      </form>
      </div>
    </div>
  );
};

export default FormWithBlur;
