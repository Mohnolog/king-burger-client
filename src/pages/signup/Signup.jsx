import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import PropTypes from "prop-types";
import "./Signup.css"; // Crée un fichier CSS simple si besoin

const Signup = ({ url, setUser }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [userType, setUserType] = useState("User"); // "User" par défaut
  const [secretKey, setSecretKey] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setErrorMessage("Les mots de passe ne correspondent pas");
      return;
    }

    if (userType === "Admin" && secretKey !== "Moadano761614") {
      setErrorMessage("Clé secrète Admin invalide");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.post(`${url}/api/user/signup`, {
        username,
        email,
        password,
        confirm,
        userType,
        secretKey,
      });

      if (response.data && response.data.token) {
        setUser(response.data.token, response.data.userType);

        if (response.data.userType === "Admin") {
          navigate("/orders");
        } else {
          navigate("/");
        }
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Erreur lors de l'inscription"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="usertype-select">
          <label>
            <input
              type="radio"
              name="userType"
              value="User"
              checked={userType === "User"}
              onChange={() => setUserType("User")}
            />
            Client
          </label>
          <label>
            <input
              type="radio"
              name="userType"
              value="Admin"
              checked={userType === "Admin"}
              onChange={() => setUserType("Admin")}
            />
            Administrateur
          </label>
        </div>

        {userType === "Admin" && (
          <input
            type="password"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            placeholder="Clé secrète Admin"
            required
          />
        )}

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Nom d'utilisateur"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mot de passe (8 caractères min.)"
          required
        />
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Confirmer le mot de passe"
          required
        />

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Inscription..." : "S'inscrire"}
        </button>
      </form>

      <p className="redirect-text">
        Déjà un compte ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
};

Signup.propTypes = {
  url: PropTypes.string.isRequired,
  setUser: PropTypes.func.isRequired,
};

export default Signup;