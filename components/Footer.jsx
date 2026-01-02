import React from 'react';
import { Heart, Github, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer>
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="mb-2 mb-md-0">
          <span className="muted">© 2026 <strong>ZOOM NOTE</strong>. Tous droits réservés.</span>
        </div>
        <div className="d-flex align-items-center gap-3">
          <span className="muted small">Fait avec <Heart size={14} color="#f43f5e" fill="#f43f5e"/> par ZOOMxx</span>
          <div className="d-flex gap-2 ms-3">
             <Github size={18} className="muted cursor-pointer"/>
             <Globe size={18} className="muted cursor-pointer"/>
          </div>
        </div>
      </div>
    </footer>
  );
};