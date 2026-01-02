import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { Dashboard } from './components/Dashboard';
import { TaskList } from './components/TaskList';
import { Settings } from './components/Settings';
import { Footer } from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('dash');

  return (
    <DataProvider>
      <nav className="navbar border-bottom py-3" style={{background: 'var(--card)', borderColor: 'var(--border) !important'}}>
        <div className="container d-flex justify-content-between align-items-center">
          <h3 className="m-0 fw-bold" style={{ color: 'var(--nav-text)', letterSpacing: '-1.5px' }}>
            ZOOM <span className="text-primary">NOTE</span>
          </h3>
          <div className="d-flex gap-2">
            <button className={`btn btn-sm px-3 ${activeTab === 'dash' ? 'btn-primary text-white' : ''}`} style={{ color: activeTab === 'dash' ? '#fff' : 'var(--nav-text)' }} onClick={() => setActiveTab('dash')}>Dashboard</button>
            <button className={`btn btn-sm px-3 ${activeTab === 'tasks' ? 'btn-primary text-white' : ''}`} style={{ color: activeTab === 'tasks' ? '#fff' : 'var(--nav-text)' }} onClick={() => setActiveTab('tasks')}>Objectifs</button>
            <button className={`btn btn-sm px-3 ${activeTab === 'set' ? 'btn-primary text-white' : ''}`} style={{ color: activeTab === 'set' ? '#fff' : 'var(--nav-text)' }} onClick={() => setActiveTab('set')}>Settings</button>
          </div>
        </div>
      </nav>

      <main>
        {activeTab === 'dash' && <Dashboard />}
        {activeTab === 'tasks' && <TaskList />}
        {activeTab === 'set' && <Settings />}
      </main>

      <Footer />
    </DataProvider>
  );
}
export default App;