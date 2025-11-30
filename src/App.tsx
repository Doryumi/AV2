import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import ListarAeronaves from './pages/aeronaves/ListarAeronaves'
import ListarPecas from './pages/pecas/ListarPecas'
import ListarEtapas from './pages/etapas/ListarEtapas'
import ListarFuncionarios from './pages/funcionarios/ListarFuncionarios'
import ListarTestes from './pages/testes/ListarTestes'
import GerarRelatorio from './pages/relatorios/GerarRelatorio'
import './App.css'

const App: React.FC = () => {
  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <>
            <Navbar />
            <Home />
          </>
        } />
        
        <Route path="/aeronaves" element={
          <>
            <Navbar />
            <ListarAeronaves />
          </>
        } />

        <Route path="/pecas" element={
          <>
            <Navbar />
            <ListarPecas />
          </>
        } />

        <Route path="/etapas" element={
          <>
            <Navbar />
            <ListarEtapas />
          </>
        } />

        <Route path="/funcionarios" element={
          <>
            <Navbar />
            <ListarFuncionarios />
          </>
        } />

        <Route path="/testes" element={
          <>
            <Navbar />
            <ListarTestes />
          </>
        } />

        <Route path="/relatorios" element={
          <>
            <Navbar />
            <GerarRelatorio />
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
