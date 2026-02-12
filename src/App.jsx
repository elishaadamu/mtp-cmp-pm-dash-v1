import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Target, 
  BarChart3, 
  CheckSquare, 
  PanelLeft, 
  ExternalLink,
  Settings,
  User,
  ShieldCheck
} from 'lucide-react';

const SITES = [
  {
    id: 'vision',
    name: 'Vision & Goals',
    url: 'https://vision-goals-obj-pm-v2.vercel.app/',
    icon: <Target size={20} />,
    description: 'Strategic planning and long-term objectives management.'
  },
  {
    id: 'perf',
    name: 'Performance Tracker',
    url: 'https://cpdcperftracker.netlify.app/',
    icon: <BarChart3 size={20} />,
    description: 'Real-time performance analytics and KPI monitoring.'
  },
  {
    id: 'obj',
    name: 'CMP Objectives',
    url: 'https://cmp-obj-pm-v1.netlify.app/',
    icon: <CheckSquare size={20} />,
    description: 'Operational objectives and project milestones.'
  },
  {
    id: 'dash',
    name: 'CMP Dashboard',
    url: 'https://cmp-dash.netlify.app/',
    icon: <LayoutDashboard size={20} />,
    description: 'Unified command center for project overview.'
  }
];

function App() {
  const [activeSite, setActiveSite] = useState('overview');

  const renderContent = () => {
    if (activeSite === 'overview') {
      return (
        <div className="portal-grid animate-fade-in">
          {SITES.map((site) => (
            <div 
              key={site.id} 
              className="portal-card"
              onClick={() => setActiveSite(site.id)}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>
                {site.icon}
              </div>
              <h3>{site.name}</h3>
              <p>{site.description}</p>
              <div className="status-badge status-online">Connected</div>
            </div>
          ))}
          
         
        </div>
      );
    }

    const currentSite = SITES.find(s => s.id === activeSite);
    return (
      <iframe 
        src={currentSite.url} 
        className="iframe-wrapper animate-fade-in"
        title={currentSite.name}
      />
    );
  };

  return (
    <div className="dashboard-container">
      <nav className="top-nav">
        <div className="logo-section">
          <PanelLeft size={24} style={{ color: '#6366f1' }} />
          <span>mtp-cmp pm dashboard</span>
        </div>

        <div className="nav-menu">
          <div 
            className={`nav-item ${activeSite === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveSite('overview')}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </div>

          {SITES.map(site => (
            <div 
              key={site.id}
              className={`nav-item ${activeSite === site.id ? 'active' : ''}`}
              onClick={() => setActiveSite(site.id)}
            >
              {site.icon}
              <span>{site.name}</span>
            </div>
          ))}
        </div>
      </nav>

      <div className="main-content">
        <header className="sub-header">
          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {activeSite === 'overview' ? 'System Overview' : `Application / ${SITES.find(s => s.id === activeSite)?.name}`}
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {activeSite !== 'overview' && (
              <a 
                href={SITES.find(s => s.id === activeSite)?.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="nav-item"
                style={{ padding: '0.4rem 0.8rem', gap: '0.4rem', background: 'rgba(255,255,255,0.05)', fontSize: '0.8rem' }}
              >
                <ExternalLink size={14} />
                <span>External View</span>
              </a>
            )}
          </div>
        </header>

        <main className="view-container">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
