import { useEffect, useState } from 'react';
import CompaniesPage from './pages/CompaniesPage';
import CustomersPage from './pages/CustomersPage';
import LeadsPage from './pages/LeadsPage';
import PipelinePage from './pages/PipelinePage';
import SocialPage from './pages/SocialPage';
import InventoryPage from './pages/InventoryPage';
import PurchasesPage from './pages/PurchasesPage';
import PosPage from './pages/PosPage';
import { api } from './services/api';

export default function App() {
  const [tab, setTab] = useState('companies');
  const [backendStatus, setBackendStatus] = useState('comprobando...');
  const [dbStatus, setDbStatus] = useState('...');

  useEffect(() => {
    let cancelled = false;
    api.get('/health').then((health) => {
      if (cancelled) return;
      setBackendStatus(health.status === 'ok' ? 'conectado' : 'error');
      setDbStatus(health.database || 'error');
    }).catch(() => { if (!cancelled) { setBackendStatus('sin conexión'); setDbStatus('error'); } });
    return () => { cancelled = true; };
  }, []);

  const tabs = [
    { id: 'companies', label: 'Empresas' },
    { id: 'customers', label: 'Clientes' },
    { id: 'leads', label: 'Leads' },
    { id: 'pipeline', label: 'Pipeline' },
    { id: 'social', label: 'Redes Sociales' },
    { id: 'inventory', label: 'Inventario' },
    { id: 'purchases', label: 'Compras' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* HEADER PRINCIPAL */}
      <header style={{ background: '#1e293b', color: 'white', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '1px', color: '#60a5fa' }}>SPIDER</span>
          <span style={{ fontSize: '12px', background: '#334155', padding: '4px 8px', borderRadius: '12px', color: '#94a3b8' }}>Fase 10 — POS</span>
        </div>
        
        {/* INDICADORES DE ESTADO */}
        <div style={{ display: 'flex', gap: '1rem', fontSize: '13px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: backendStatus === 'conectado' ? '#22c55e' : '#ef4444' }}></div>
            <span>Backend</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dbStatus === 'ok' ? '#22c55e' : '#ef4444' }}></div>
            <span>Base de Datos</span>
          </div>
        </div>
      </header>

      {/* BARRA DE NAVEGACIÓN (TABS) */}
      <nav style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '0 2rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="tab-button"
            style={tabStyle(tab === t.id)}
          >
            {t.label}
          </button>
        ))}
        
        {/* Botón POS Destacado */}
        <button
          onClick={() => setTab('pos')}
          className="tab-button"
          style={{ 
            ...tabStyle(tab === 'pos'), 
            marginLeft: 'auto', // Lo empuja a la derecha
            background: tab === 'pos' ? '#059669' : '#ecfdf5', 
            color: tab === 'pos' ? 'white' : '#059669',
            fontWeight: 'bold',
            borderBottom: '3px solid transparent' 
          }}
        >
          🛒 Punto de Venta
        </button>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        {tab === 'companies' && <CompaniesPage />}
        {tab === 'customers' && <CustomersPage />}
        {tab === 'leads' && <LeadsPage />}
        {tab === 'pipeline' && <PipelinePage />}
        {tab === 'social' && <SocialPage />}
        {tab === 'inventory' && <InventoryPage />}
        {tab === 'purchases' && <PurchasesPage />}
        {tab === 'pos' && <PosPage />}
      </main>
      
    </div>
  );
}

function tabStyle(active) {
  return {
    padding: '1rem 1.25rem',
    border: 'none',
    background: 'transparent',
    color: active ? '#0d6efd' : '#64748b',
    borderBottom: active ? '3px solid #0d6efd' : '3px solid transparent',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: active ? '600' : '500',
    whiteSpace: 'nowrap'
  };
}