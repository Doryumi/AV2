import React from 'react'
import './GerarRelatorio.css'

const GerarRelatorio: React.FC = () => {
  return (
    <div className="relatorios-container">
      <div className="relatorios-card">
        <h1 className="relatorios-title">Gerar Relatório</h1>
        
        <form className="relatorios-form" onSubmit={(e) => e.preventDefault()}>
          <div className="relatorios-form-group">
            <label className="relatorios-label">Aeronave</label>
            <select className="relatorios-select">
              <option>Selecione</option>
              <option>A001 - Boeing 737</option>
              <option>A002 - Airbus A320</option>
              <option>M001 - F-16 Fighting Falcon</option>
            </select>
          </div>
          <div className="relatorios-form-group">
            <label className="relatorios-label">Cliente</label>
            <input type="text" className="relatorios-input" placeholder="Nome do cliente" />
          </div>
          <div className="relatorios-form-group">
            <label className="relatorios-label">Data de Entrega</label>
            <input type="date" className="relatorios-input" />
          </div>
          <div className="relatorios-form-actions">
            <button type="submit" className="relatorios-btn-gerar">Gerar Relatório</button>
          </div>
        </form>

        <div className="relatorios-section">
          <h2 className="relatorios-section-title">Relatórios Disponíveis</h2>
          <div className="relatorios-list">
            <div className="relatorios-item">
              <div className="relatorios-item-info">
                <div className="relatorios-item-title">Relatório - Boeing 737 (A001)</div>
                <div className="relatorios-item-date">Gerado em 15/11/2024</div>
              </div>
              <div className="relatorios-item-actions">
                <button className="relatorios-btn-visualizar">Visualizar</button>
                <button className="relatorios-btn-download">Download</button>
              </div>
            </div>
            <div className="relatorios-item">
              <div className="relatorios-item-info">
                <div className="relatorios-item-title">Relatório - Airbus A320 (A002)</div>
                <div className="relatorios-item-date">Gerado em 20/11/2024</div>
              </div>
              <div className="relatorios-item-actions">
                <button className="relatorios-btn-visualizar">Visualizar</button>
                <button className="relatorios-btn-download">Download</button>
              </div>
            </div>
            <div className="relatorios-item">
              <div className="relatorios-item-info">
                <div className="relatorios-item-title">Relatório - F-16 Fighting Falcon (M001)</div>
                <div className="relatorios-item-date">Gerado em 25/11/2024</div>
              </div>
              <div className="relatorios-item-actions">
                <button className="relatorios-btn-visualizar">Visualizar</button>
                <button className="relatorios-btn-download">Download</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GerarRelatorio
