import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

const Login = ({ url, setUser }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      // Connexion client
      const response = await axios.post(`${url}/api/user/login`, data);

      if (response.data && response.data.token) {
        toast.success("Bienvenue ! Votre compte fidélité est connecté.");
        
        // On enregistre le token et les infos du client
        setUser(response.data.token, "User");

        // Redirection DIRECTE et UNIQUE vers l'accueil de la borne
        navigate("/");
      } else {
        toast.error(response.data.message || "Identifiants incorrects");
      }
    } catch (error) {
      console.error("Erreur de connexion client :", error);
      toast.error(
        error.response?.data?.message || "Erreur lors de la connexion"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={onLogin} className="login-form">
        <h2>Espace Fidélité Client</h2>
        <p style={{ textAlign: "center", marginBottom: "15px", color: "#666" }}>
          Connectez-vous pour utiliser vos avantages
        </p>

        <div className="input-group">
          <label htmlFor="email">Adresse Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Ex: jean.dupont@email.com"
            value={data.email}
            onChange={onChangeHandler}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={data.password}
            onChange={onChangeHandler}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="login-btn">
          {loading ? "Connexion..." : "Se connecter sur la borne"}
        </button>

        <p className="redirect-text" style={{ marginTop: "15px", textAlign: "center" }}>
          Nouveau sur la borne ? <Link to="/signup">Créer un compte fidélité</Link>
        </p>
      </form>
    </div>
  );
};

Login.propTypes = {
  url: PropTypes.string.isRequired,
  setUser: PropTypes.func.isRequired,
};

export default Login;