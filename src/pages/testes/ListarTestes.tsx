import React from 'react'
import './ListarTestes.css'

const ListarTestes: React.FC = () => {
  const mockData = [
    { aeronave: 'A001', tipo: 'Elétrico', resultado: 'Aprovado', data: '2024-11-15', observacoes: 'Todos sistemas OK' },
    { aeronave: 'A002', tipo: 'Hidráulico', resultado: 'Reprovado', data: '2024-11-20', observacoes: 'Vazamento detectado' },
  ]

  return (
    <div className="testes-container">
      <div className="testes-header">
        <h1 className="testes-title">Testes</h1>
        <button className="testes-btn-registrar">Registrar Teste</button>
      </div>
      <div className="testes-table-container">
        <table className="testes-table">
          <thead>
            <tr>
              <th>Aeronave</th>
              <th>Tipo</th>
              <th>Resultado</th>
              <th>Data</th>
              <th>Observações</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((t, i) => (
              <tr key={i}>
                <td>{t.aeronave}</td>
                <td>{t.tipo}</td>
                <td>
                  <span className={`testes-badge ${t.resultado === 'Aprovado' ? 'testes-badge-aprovado' : 'testes-badge-reprovado'}`}>
                    {t.resultado}
                  </span>
                </td>
                <td>{t.data}</td>
                <td>{t.observacoes}</td>
                <td className="testes-actions">
                  <button className="testes-btn-detalhes">Detalhes</button>
                  <button className="testes-btn-excluir">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListarTestes
