# Guidely PWA - Travel Guide App

Applicazione Progressive Web App (PWA) per guide turistiche, costruita con React.js e Vite.

## 🚀 Caratteristiche

- **PWA Ready**: Installabile, offline-first, notifiche push
- **Mobile First**: Design responsive ottimizzato per dispositivi mobili
- **Modern UI**: Design system basato sul Material Design
- **React Router**: Navigazione client-side
- **Cosmos DB**: Backend database (in configurazione)

## 📋 Prerequisiti

- Node.js (v18 o superiore)
- npm o yarn

## 🛠️ Installazione

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Preview build di produzione
npm run preview
```

## 🎨 Design System

L'applicazione utilizza un design system completo con:

- Palette colori personalizzata (Primary Purple: #9368B7)
- Sistema di spaziatura basato su 4px
- Componenti UI riutilizzabili
- Transizioni e animazioni fluide

## 📱 Schermate

### Implementate
- ✅ Sign In - Pagina di accesso utente

### In Sviluppo
- 🔄 Sign Up - Registrazione utente
- 🔄 Home - Dashboard principale
- 🔄 Destination Detail - Dettaglio destinazione
- 🔄 Profile - Profilo guida turistica
- 🔄 Bookings - Gestione prenotazioni

## 🗂️ Struttura Progetto

```
guidely-app/
├── public/              # Asset statici
├── src/
│   ├── components/      # Componenti UI riutilizzabili
│   │   ├── Button.jsx
│   │   └── Input.jsx
│   ├── pages/          # Pagine dell'applicazione
│   │   └── SignIn.jsx
│   ├── styles/         # CSS globali
│   ├── App.jsx         # Componente principale
│   └── main.jsx        # Entry point
├── index.html
├── vite.config.js      # Configurazione Vite + PWA
└── package.json
```

## 🎯 Tecnologie

- **React 18** - Library UI
- **Vite** - Build tool e dev server
- **React Router** - Routing
- **Lucide React** - Icon library
- **Vite PWA Plugin** - PWA functionality
- **Azure Cosmos DB** - Database (in configurazione)

## 👥 Attori Principali

- **Guida Turistica**: Utente principale dell'applicazione
- **Turista**: Cliente finale
- **Admin**: Gestione backoffice

## 📄 Licenza

Progetto privato - Guidely © 2026

## 🔗 Link Utili

- [Documentazione React](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [PWA Documentation](https://vite-pwa-org.netlify.app)
