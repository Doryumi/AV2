import React from 'react'
import './ListarPecas.css'

const ListarPecas: React.FC = () => {
  const mockData = [
    { nome: 'Motor Turbofan', tipo: 'Importada', fornecedor: 'GE Aviation', status: 'Em Produção', aeronave: 'A001' },
    { nome: 'Trem de Pouso', tipo: 'Nacional', fornecedor: 'Embraer', status: 'Pronta', aeronave: 'A002' },
  ]

  return (
    <div className="pecas-container">
      <div className="pecas-header">
        <h1 className="pecas-title">Peças</h1>
        <button className="pecas-btn-cadastrar">Cadastrar Peça</button>
      </div>
      <div className="pecas-table-container">
        <table className="pecas-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Fornecedor</th>
              <th>Status</th>
              <th>Aeronave</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((p, i) => (
              <tr key={i}>
                <td>{p.nome}</td>
                <td>{p.tipo}</td>
                <td>{p.fornecedor}</td>
                <td>
                  <span className="pecas-badge">{p.status}</span>
                </td>
                <td>{p.aeronave}</td>
                <td className="pecas-actions">
                  <button className="pecas-btn-editar">Editar</button>
                  <button className="pecas-btn-excluir">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListarPecas
