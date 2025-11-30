import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-logo">Aerocode</h1>
          <p className="login-subtitle">Sistema de Gerenciamento de Aeronaves</p>
        </div>

        <form className="login-form" onSubmit={(e) => { e.preventDefault(); navigate('/') }}>
          <div className="login-form-group">
            <label className="login-label">Usuário</label>
            <input
              type="text"
              className="login-input"
              placeholder="Digite seu usuário"
            />
          </div>

          <div className="login-form-group">
            <label className="login-label">Senha</label>
            <input
              type="password"
              className="login-input"
              placeholder="Digite sua senha"
            />
          </div>

          <button type="submit" className="login-btn">
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
