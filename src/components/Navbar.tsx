import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

const Navbar: React.FC = () => {
  const navigate = useNavigate()
  const mockUser = { nome: 'João Silva', nivel: 'Administrador' }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            Aerocode
          </Link>
          
          <div className="navbar-menu">
            <Link to="/aeronaves" className="navbar-link">
              Aeronaves
            </Link>
            <Link to="/pecas" className="navbar-link">
              Peças
            </Link>
            <Link to="/etapas" className="navbar-link">
              Etapas
            </Link>
            <Link to="/funcionarios" className="navbar-link">
              Funcionários
            </Link>
            <Link to="/testes" className="navbar-link">
              Testes
            </Link>
            <Link to="/relatorios" className="navbar-link">
              Relatórios
            </Link>
          </div>

          <div className="navbar-user-section">
            <div className="navbar-user-info">
              <div className="navbar-user-name">{mockUser.nome}</div>
              <div className="navbar-user-role">{mockUser.nivel}</div>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="navbar-logout-btn"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
