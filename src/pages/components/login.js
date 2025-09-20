import React, { useState } from "react";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaValue, setCaptchaValue] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaValue) {
      alert("Por favor completa el reCAPTCHA");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/auth/login`,
        {
          email,
          password,
          captcha: captchaValue,
        }
      );

      alert("✅ Login exitoso");
      console.log("Token recibido:", response.data);

      // Guardar token
      localStorage.setItem("token", response.data.token);

      // Redirigir al dashboard
      window.location.href = "/dashboard";
    } catch (error) {
      console.error(error);
      alert("❌ Error en login");
    }
  };

  const handleGoogleLogin = () => {
    // Redirige al flujo OAuth del backend
    window.location.href = `${process.env.REACT_APP_API_BASE}/oauth2/authorization/google?redirect_uri=http://localhost:3000/dashboard`;
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-lg">
            <h2 className="text-center mb-4">Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Correo</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3 text-center">
                <ReCAPTCHA
                  sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                  onChange={setCaptchaValue}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Ingresar
              </button>
            </form>

            <hr />

            <div className="text-center">
              <button
                type="button"
                className="btn btn-danger w-100"
                onClick={handleGoogleLogin}
              >
                <i className="bi bi-google me-2"></i> Ingresar con Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
