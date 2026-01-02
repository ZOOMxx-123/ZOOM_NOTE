import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export const Settings = () => {
  const { tasks, setTasks, settings, setSettings, themes } = useContext(DataContext);

  const exportToJSONFile = () => {
    const data = JSON.stringify({ tasks, settings }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zoom_note_data.json";
    link.click();
  };

  const importFromJSONFile = (e) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      if (data.tasks) setTasks(data.tasks);
      if (data.settings) setSettings(data.settings);
    };
    reader.readAsText(e.target.files[0]);
  };

  return (
    <div className="container py-4 fade-in">
      <div className="glass-card p-4">
        <h3 className="mb-4 fw-bold">Configuration ZOOM NOTE</h3>
        
        <div className="mb-4">
          <label className="muted mb-2">Nom d'utilisateur</label>
          <input className="form-control nexus-input" value={settings.userName} onChange={(e) => setSettings({...settings, userName: e.target.value})} />
        </div>

        <h5 className="mb-3">Thèmes de l'Application</h5>
        <div className="row g-3 mb-5">
          {Object.entries(themes).map(([id, t]) => (
            <div className="col-6 col-md-3" key={id}>
              <div 
                onClick={() => setSettings({...settings, theme: id})}
                className={`p-3 rounded border text-center transition-all ${settings.theme === id ? 'border-primary shadow' : 'border-secondary opacity-75'}`}
                style={{ background: t.card, cursor: 'pointer' }}
              >
                <div style={{ color: t.text, fontWeight: 'bold' }}>{t.name}</div>
              </div>
            </div>
          ))}
        </div>

        <h5 className="mb-3">Gestion du Fichier JSON</h5>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={exportToJSONFile}>Exporter en fichier .json</button>
          <label className="btn btn-outline-success m-0">
            Importer un fichier .json <input type="file" hidden onChange={importFromJSONFile} accept=".json" />
          </label>
        </div>
      </div>
    </div>
  );
};