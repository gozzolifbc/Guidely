import React from 'react';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import './BackofficeDashboard.css';

const BackofficeDashboard = () => {
  // Dati di esempio per le statistiche
  const stats = [
    {
      icon: Users,
      label: 'Guide Attive',
      value: '24',
      change: '+12%',
      changeType: 'positive',
      color: 'teal'
    },
    {
      icon: Calendar,
      label: 'Prenotazioni Oggi',
      value: '18',
      change: '+5',
      changeType: 'positive',
      color: 'blue'
    },
    {
      icon: Clock,
      label: 'In Attesa',
      value: '7',
      change: '-3',
      changeType: 'negative',
      color: 'orange'
    },
    {
      icon: DollarSign,
      label: 'Fatturato Mese',
      value: '€12.450',
      change: '+18%',
      changeType: 'positive',
      color: 'green'
    }
  ];

  const recentBookings = [
    { id: 1, guide: 'Mario Rossi', client: 'Hotel Excelsior', date: '2026-01-22', status: 'confirmed', time: '10:00' },
    { id: 2, guide: 'Laura Bianchi', client: 'Tour Operator ABC', date: '2026-01-22', status: 'pending', time: '14:30' },
    { id: 3, guide: 'Giuseppe Verdi', client: 'Agenzia Viaggi XYZ', date: '2026-01-23', status: 'confirmed', time: '09:00' },
    { id: 4, guide: 'Sofia Romano', client: 'Gruppo Turistico 123', date: '2026-01-23', status: 'cancelled', time: '11:00' },
  ];

  const topGuides = [
    { name: 'Mario Rossi', tours: 45, rating: 4.9, revenue: '€3.200' },
    { name: 'Laura Bianchi', tours: 38, rating: 4.8, revenue: '€2.850' },
    { name: 'Giuseppe Verdi', tours: 32, rating: 4.7, revenue: '€2.400' },
    { name: 'Sofia Romano', tours: 28, rating: 4.9, revenue: '€2.100' },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'confirmed':
        return <CheckCircle size={16} className="status-icon confirmed" />;
      case 'pending':
        return <AlertCircle size={16} className="status-icon pending" />;
      case 'cancelled':
        return <XCircle size={16} className="status-icon cancelled" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'confirmed':
        return 'Confermata';
      case 'pending':
        return 'In attesa';
      case 'cancelled':
        return 'Cancellata';
      default:
        return status;
    }
  };

  return (
    <div className="backoffice-dashboard">
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card stat-${stat.color}`}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">{stat.value}</h3>
                <span className={`stat-change ${stat.changeType}`}>
                  <TrendingUp size={14} />
                  {stat.change} questo mese
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="content-grid">
        {/* Recent Bookings */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3 className="card-title">Prenotazioni Recenti</h3>
            <button className="card-action">Vedi tutte</button>
          </div>
          <div className="card-content">
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Guida</th>
                    <th>Cliente</th>
                    <th>Data</th>
                    <th>Ora</th>
                    <th>Stato</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="font-medium">{booking.guide}</td>
                      <td>{booking.client}</td>
                      <td>{new Date(booking.date).toLocaleDateString('it-IT')}</td>
                      <td>{booking.time}</td>
                      <td>
                        <span className={`status-badge ${booking.status}`}>
                          {getStatusIcon(booking.status)}
                          {getStatusLabel(booking.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top Guides */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3 className="card-title">Top Guide del Mese</h3>
            <button className="card-action">Vedi tutte</button>
          </div>
          <div className="card-content">
            <div className="guides-list">
              {topGuides.map((guide, index) => (
                <div key={index} className="guide-item">
                  <div className="guide-rank">#{index + 1}</div>
                  <div className="guide-info">
                    <p className="guide-name">{guide.name}</p>
                    <p className="guide-stats">
                      {guide.tours} tour • ⭐ {guide.rating}
                    </p>
                  </div>
                  <div className="guide-revenue">{guide.revenue}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackofficeDashboard;
