import React from 'react'
import './ListarEtapas.css'

const ListarEtapas: React.FC = () => {
  const mockData = [
    { nome: 'Montagem de Fuselagem', prazo: '2024-12-31', status: 'Em Andamento', aeronave: 'A001', funcionarios: 5 },
    { nome: 'Instalação de Motores', prazo: '2025-01-15', status: 'Pendente', aeronave: 'A002', funcionarios: 3 },
  ]

  return (
    <div className="etapas-container">
      <div className="etapas-header">
        <h1 className="etapas-title">Etapas</h1>
        <button className="etapas-btn-cadastrar">Cadastrar Etapa</button>
      </div>
      <div className="etapas-table-container">
        <table className="etapas-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Prazo</th>
              <th>Status</th>
              <th>Aeronave</th>
              <th>Funcionários</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((e, i) => (
              <tr key={i}>
                <td>{e.nome}</td>
                <td>{e.prazo}</td>
                <td>
                  <span className="etapas-badge">{e.status}</span>
                </td>
                <td>{e.aeronave}</td>
                <td>{e.funcionarios}</td>
                <td className="etapas-actions">
                  <button className="etapas-btn-editar">Editar</button>
                  <button className="etapas-btn-excluir">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListarEtapas
