import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Mail, Phone, Star } from 'lucide-react';
import Button from '../components/Button';
import './BackofficeGuides.css';

const BackofficeGuides = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dati di esempio
  const guides = [
    {
      id: 1,
      name: 'Mario Rossi',
      email: 'mario.rossi@email.com',
      phone: '+39 333 1234567',
      languages: ['Italiano', 'Inglese', 'Francese'],
      tours: 45,
      rating: 4.9,
      status: 'active',
      licenseNumber: 'GT-RM-12345'
    },
    {
      id: 2,
      name: 'Laura Bianchi',
      email: 'laura.bianchi@email.com',
      phone: '+39 334 2345678',
      languages: ['Italiano', 'Inglese', 'Spagnolo'],
      tours: 38,
      rating: 4.8,
      status: 'active',
      licenseNumber: 'GT-MI-23456'
    },
    {
      id: 3,
      name: 'Giuseppe Verdi',
      email: 'giuseppe.verdi@email.com',
      phone: '+39 335 3456789',
      languages: ['Italiano', 'Tedesco'],
      tours: 32,
      rating: 4.7,
      status: 'inactive',
      licenseNumber: 'GT-FI-34567'
    },
  ];

  const filteredGuides = guides.filter(guide =>
    guide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guide.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="backoffice-guides">
      {/* Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title-section">Gestione Guide Turistiche</h2>
          <p className="page-description">Visualizza e gestisci tutte le guide registrate</p>
        </div>
        <Button variant="primary" onClick={() => console.log('Aggiungi guida')}>
          <Plus size={20} />
          Aggiungi Guida
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="filters-bar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Cerca per nome o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          <button className="filter-btn active">Tutte ({guides.length})</button>
          <button className="filter-btn">Attive ({guides.filter(g => g.status === 'active').length})</button>
          <button className="filter-btn">Inattive ({guides.filter(g => g.status === 'inactive').length})</button>
        </div>
      </div>

      {/* Guides Table */}
      <div className="content-card">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Guida</th>
                <th>Contatti</th>
                <th>Lingue</th>
                <th>N. Licenza</th>
                <th>Tours</th>
                <th>Rating</th>
                <th>Stato</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {filteredGuides.map((guide) => (
                <tr key={guide.id}>
                  <td>
                    <div className="guide-cell">
                      <div className="guide-avatar">{guide.name[0]}</div>
                      <div>
                        <p className="guide-name">{guide.name}</p>
                        <p className="guide-license">{guide.licenseNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <div className="contact-item">
                        <Mail size={14} />
                        <span>{guide.email}</span>
                      </div>
                      <div className="contact-item">
                        <Phone size={14} />
                        <span>{guide.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="languages">
                      {guide.languages.map((lang, idx) => (
                        <span key={idx} className="language-tag">{lang}</span>
                      ))}
                    </div>
                  </td>
                  <td className="font-mono">{guide.licenseNumber}</td>
                  <td className="text-center">{guide.tours}</td>
                  <td>
                    <div className="rating">
                      <Star size={16} fill="currentColor" />
                      {guide.rating}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${guide.status}`}>
                      {guide.status === 'active' ? 'Attiva' : 'Inattiva'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn edit" title="Modifica">
                        <Edit2 size={16} />
                      </button>
                      <button className="action-btn delete" title="Elimina">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BackofficeGuides;
