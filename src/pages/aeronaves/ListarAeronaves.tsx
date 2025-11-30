import React from 'react'
import './ListarAeronaves.css'

const ListarAeronaves: React.FC = () => {
  const mockData = [
    { codigo: 'A001', modelo: 'Boeing 737', tipo: 'Comercial', capacidade: 180, alcance: 5000 },
    { codigo: 'A002', modelo: 'Airbus A320', tipo: 'Comercial', capacidade: 150, alcance: 6000 },
    { codigo: 'M001', modelo: 'F-16 Fighting Falcon', tipo: 'Militar', capacidade: 2, alcance: 4000 },
  ]

  return (
    <div className="aeronaves-container">
      <div className="aeronaves-header">
        <h1 className="aeronaves-title">Aeronaves</h1>
        <button className="aeronaves-btn-cadastrar">
          Cadastrar Aeronave
        </button>
      </div>

      <div className="aeronaves-table-container">
        <table className="aeronaves-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Modelo</th>
              <th>Tipo</th>
              <th>Capacidade</th>
              <th>Alcance (km)</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((a) => (
              <tr key={a.codigo}>
                <td>{a.codigo}</td>
                <td>{a.modelo}</td>
                <td>
                  <span className={`aeronaves-badge ${a.tipo === 'Comercial' ? 'aeronaves-badge-comercial' : 'aeronaves-badge-militar'}`}>
                    {a.tipo}
                  </span>
                </td>
                <td>{a.capacidade}</td>
                <td>{a.alcance}</td>
                <td className="aeronaves-actions">
                  <button className="aeronaves-btn-editar">Editar</button>
                  <button className="aeronaves-btn-excluir">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListarAeronaves
