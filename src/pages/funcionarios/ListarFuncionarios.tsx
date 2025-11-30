import React from 'react'
import './ListarFuncionarios.css'

const ListarFuncionarios: React.FC = () => {
  const mockData = [
    { cpf: '12345678901', nome: 'João Silva', telefone: '(11) 99999-9999', usuario: 'joao.silva', nivel: 'Admin' },
    { cpf: '98765432109', nome: 'Maria Santos', telefone: '(11) 88888-8888', usuario: 'maria.santos', nivel: 'Engenheiro' },
  ]

  return (
    <div className="funcionarios-container">
      <div className="funcionarios-header">
        <h1 className="funcionarios-title">Funcionários</h1>
        <button className="funcionarios-btn-cadastrar">Cadastrar Funcionário</button>
      </div>
      <div className="funcionarios-table-container">
        <table className="funcionarios-table">
          <thead>
            <tr>
              <th>CPF</th>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Usuário</th>
              <th>Nível</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((f) => (
              <tr key={f.cpf}>
                <td>{f.cpf}</td>
                <td>{f.nome}</td>
                <td>{f.telefone}</td>
                <td>{f.usuario}</td>
                <td>
                  <span className="funcionarios-badge">{f.nivel}</span>
                </td>
                <td className="funcionarios-actions">
                  <button className="funcionarios-btn-editar">Editar</button>
                  <button className="funcionarios-btn-excluir">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListarFuncionarios
