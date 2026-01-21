import React, { useState } from 'react';
import { Mail, Lock, User, Phone, Eye, EyeOff, Calendar, FileText, Upload, MapPin, ChevronRight, ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import logo from '../assets/logomanumenti.png';
import './SignUpWizard.css';

const SignUpWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Step 1 - Dati Completi
  const [step1Data, setStep1Data] = useState({
    // Dati personali
    nome: '',
    cognome: '',
    dataNascita: '',
    codiceFiscale: '',
    nazionalita: 'Italiana',
    
    // Contatti
    email: '',
    telefono: '',
    whatsapp: false,
    password: '',
    confirmPassword: '',
    
    // Residenza
    indirizzo: '',
    cap: '',
    citta: '',
    provincia: '',
    paese: 'Italia',
    
    // Documento
    tipoDocumento: 'Carta identità',
    numeroDocumento: '',
    scadenzaDocumento: '',
    documentoFronte: null,
    documentoRetro: null,
    
    // Abilitazione guida
    numeroLicenza: '',
    enteRegione: '',
    certificato: null,
    scadenzaCertificato: '',
    
    // Consensi
    privacy: false,
    termini: false,
    marketing: false
  });

  // Step 2 - Buffer
  const [bufferTime, setBufferTime] = useState('30');

  // Step 3 - Configurazioni
  const [step3Data, setStep3Data] = useState({
    lingua: 'Italiano',
    notifichePush: true,
    promemoriaEmail: false,
    aggiornamentiServizio: true
  });

  const [errors, setErrors] = useState({});
  
  // Stato per sezioni collassabili (facoltative)
  const [expandedSections, setExpandedSections] = useState({
    residenza: false,
    documento: false,
    abilitazione: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleStep1Change = (e) => {
    const { name, value, type, checked } = e.target;
    setStep1Data(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileUpload = (fieldName, file) => {
    setStep1Data(prev => ({
      ...prev,
      [fieldName]: file
    }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    // Dati personali - OBBLIGATORI
    if (!step1Data.nome) newErrors.nome = 'Nome è richiesto';
    if (!step1Data.cognome) newErrors.cognome = 'Cognome è richiesto';
    if (!step1Data.dataNascita) newErrors.dataNascita = 'Data di nascita è richiesta';
    if (!step1Data.codiceFiscale) newErrors.codiceFiscale = 'Codice fiscale è richiesto';
    
    // Contatti - OBBLIGATORI
    if (!step1Data.email) newErrors.email = 'Email è richiesta';
    else if (!/\S+@\S+\.\S+/.test(step1Data.email)) newErrors.email = 'Email non valida';
    if (!step1Data.telefono) newErrors.telefono = 'Telefono è richiesto';
    if (!step1Data.password) newErrors.password = 'Password è richiesta';
    else if (step1Data.password.length < 8) newErrors.password = 'Password deve essere almeno 8 caratteri';
    if (step1Data.password !== step1Data.confirmPassword) newErrors.confirmPassword = 'Le password non corrispondono';
    
    // Residenza - FACOLTATIVA (rimossa validazione)
    // Documento - FACOLTATIVO (rimossa validazione)
    // Abilitazione - FACOLTATIVA (rimossa validazione)
    
    // Consensi - OBBLIGATORI
    if (!step1Data.privacy) newErrors.privacy = 'Devi accettare la privacy policy';
    if (!step1Data.termini) newErrors.termini = 'Devi accettare i termini e condizioni';
    
    return newErrors;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      const newErrors = validateStep1();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }
    
    setCurrentStep(prev => Math.min(prev + 1, 3));
    window.scrollTo(0, 0);
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Registration complete:', {
        step1Data,
        bufferTime,
        step3Data
      });
      setIsLoading(false);
      // Redirect to dashboard
    }, 1500);
  };

  return (
    <div className="signup-wizard-page">
      <div className="signup-wizard-container">
        {/* Header */}
        <div className="wizard-header">
          <div className="logo-container">
            <div className="logo">
              <img src={logo} alt="Guidely Logo" />
            </div>
          </div>
          <h1 className="wizard-title">Registrazione Guida Turistica</h1>
          
          {/* Progress Indicator */}
          <div className="wizard-progress">
            <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-label">Dati</div>
            </div>
            <div className={`progress-line ${currentStep >= 2 ? 'active' : ''}`}></div>
            <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Buffer</div>
            </div>
            <div className={`progress-line ${currentStep >= 3 ? 'active' : ''}`}></div>
            <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-label">Config</div>
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="wizard-content">
          {currentStep === 1 && (
            <Step1Content 
              data={step1Data}
              errors={errors}
              onChange={handleStep1Change}
              onFileUpload={handleFileUpload}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              showConfirmPassword={showConfirmPassword}
              setShowConfirmPassword={setShowConfirmPassword}
              expandedSections={expandedSections}
              toggleSection={toggleSection}
            />
          )}

          {currentStep === 2 && (
            <Step2Content 
              selectedBuffer={bufferTime}
              onSelectBuffer={setBufferTime}
            />
          )}

          {currentStep === 3 && (
            <Step3Content 
              data={step3Data}
              onChange={(field, value) => setStep3Data(prev => ({ ...prev, [field]: value }))}
            />
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="wizard-navigation">
          {currentStep > 1 && (
            <Button variant="secondary" onClick={handlePrevious} icon={<ChevronLeft size={20} />}>
              Indietro
            </Button>
          )}
          
          {currentStep < 3 ? (
            <Button variant="primary" onClick={handleNext} fullWidth={currentStep === 1}>
              Salva e Continua <ChevronRight size={20} />
            </Button>
          ) : (
            <Button 
              variant="primary" 
              onClick={handleSubmit} 
              disabled={isLoading}
              fullWidth
            >
              {isLoading ? 'Completamento...' : 'Completa Registrazione'}
            </Button>
          )}
        </div>

        {/* Sign In Link */}
        {currentStep === 1 && (
          <div className="signin-prompt">
            <p>
              Hai già un account?{' '}
              <a href="/signin" className="signin-link">
                Accedi
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Step 1 Component
const Step1Content = ({ data, errors, onChange, onFileUpload, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, expandedSections, toggleSection }) => {
  return (
    <div className="step-content">
      {/* Dati Personali */}
      <section className="form-section">
        <h3 className="section-title">Dati Personali</h3>
        <div className="form-row">
          <Input
            type="text"
            name="nome"
            placeholder="Mario"
            value={data.nome}
            onChange={onChange}
            icon={<User size={20} />}
            error={errors.nome}
            label="Nome*"
          />
          <Input
            type="text"
            name="cognome"
            placeholder="Rossi"
            value={data.cognome}
            onChange={onChange}
            error={errors.cognome}
            label="Cognome*"
          />
        </div>
        
        <div className="form-row">
          <Input
            type="date"
            name="dataNascita"
            value={data.dataNascita}
            onChange={onChange}
            icon={<Calendar size={20} />}
            error={errors.dataNascita}
            label="Data di Nascita*"
          />
          <Input
            type="text"
            name="codiceFiscale"
            placeholder="RSSMRA80A01H501Z"
            value={data.codiceFiscale}
            onChange={onChange}
            icon={<FileText size={20} />}
            error={errors.codiceFiscale}
            label="Codice Fiscale*"
          />
        </div>

        <div className="form-select-wrapper">
          <label className="input-label">Nazionalità</label>
          <select name="nazionalita" value={data.nazionalita} onChange={onChange} className="form-select">
            <option value="Italiana">Italiana</option>
            <option value="Straniera">Straniera</option>
          </select>
        </div>
      </section>

      {/* Contatti */}
      <section className="form-section">
        <h3 className="section-title">Contatti</h3>
        <Input
          type="email"
          name="email"
          placeholder="mario.rossi@email.com"
          value={data.email}
          onChange={onChange}
          icon={<Mail size={20} />}
          error={errors.email}
          label="Email*"
        />
        
        <Input
          type="tel"
          name="telefono"
          placeholder="+39 333 1234567"
          value={data.telefono}
          onChange={onChange}
          icon={<Phone size={20} />}
          error={errors.telefono}
          label="Telefono*"
        />

        <div className="checkbox-row">
          <label className="checkbox-label-inline">
            <input
              type="checkbox"
              name="whatsapp"
              checked={data.whatsapp}
              onChange={onChange}
              className="checkbox-input"
            />
            <span>WhatsApp attivo</span>
          </label>
        </div>

        <div className="password-input-wrapper">
          <Input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Crea una password sicura"
            value={data.password}
            onChange={onChange}
            icon={<Lock size={20} />}
            error={errors.password}
            label="Password*"
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="password-input-wrapper">
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            placeholder="Conferma password"
            value={data.confirmPassword}
            onChange={onChange}
            icon={<Lock size={20} />}
            error={errors.confirmPassword}
            label="Conferma Password*"
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </section>

      {/* Residenza */}
      <section className="form-section collapsible">
        <div className="section-header" onClick={() => toggleSection('residenza')}>
          <div>
            <h3 className="section-title">Residenza</h3>
            <p className="section-note-inline">Facoltativo - Completabile in seguito</p>
          </div>
          {expandedSections.residenza ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        
        <div className={`collapsible-content ${expandedSections.residenza ? 'expanded' : ''}`}>
          <Input
          type="text"
          name="indirizzo"
          placeholder="Via Roma, 123"
          value={data.indirizzo}
          onChange={onChange}
          icon={<MapPin size={20} />}
          error={errors.indirizzo}
          label="Indirizzo"
        />
        
        <div className="form-row">
          <Input
            type="text"
            name="cap"
            placeholder="00100"
            value={data.cap}
            onChange={onChange}
            error={errors.cap}
            label="CAP"
          />
          <Input
            type="text"
            name="citta"
            placeholder="Roma"
            value={data.citta}
            onChange={onChange}
            error={errors.citta}
            label="Città"
          />
        </div>

        <div className="form-row">
          <div className="form-select-wrapper">
            <label className="input-label">Provincia</label>
            <select name="provincia" value={data.provincia} onChange={onChange} className="form-select">
              <option value="">Seleziona</option>
              <option value="RM">RM</option>
              <option value="MI">MI</option>
              <option value="NA">NA</option>
              <option value="TO">TO</option>
            </select>
          </div>
          
          <div className="form-select-wrapper">
            <label className="input-label">Paese</label>
            <select name="paese" value={data.paese} onChange={onChange} className="form-select">
              <option value="Italia">Italia</option>
              <option value="Altro">Altro</option>
            </select>
          </div>
        </div>
        </div>
      </section>

      {/* Documento d'identità */}
      <section className="form-section collapsible">
        <div className="section-header" onClick={() => toggleSection('documento')}>
          <div>
            <h3 className="section-title">Documento d'Identità</h3>
            <p className="section-note-inline">Facoltativo - Completabile in seguito</p>
          </div>
          {expandedSections.documento ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        
        <div className={`collapsible-content ${expandedSections.documento ? 'expanded' : ''}`}>
          <div className="form-select-wrapper">
          <label className="input-label">Tipo Documento</label>
          <select name="tipoDocumento" value={data.tipoDocumento} onChange={onChange} className="form-select">
            <option value="Carta identità">Carta d'Identità</option>
            <option value="Passaporto">Passaporto</option>
            <option value="Patente">Patente</option>
          </select>
        </div>

        <div className="form-row">
          <Input
            type="text"
            name="numeroDocumento"
            placeholder="AA1234567"
            value={data.numeroDocumento}
            onChange={onChange}
            error={errors.numeroDocumento}
            label="N. Documento"
          />
          <Input
            type="date"
            name="scadenzaDocumento"
            value={data.scadenzaDocumento}
            onChange={onChange}
            error={errors.scadenzaDocumento}
            label="Scadenza"
          />
        </div>

        <div className="form-row">
          <FileUpload
            label="Fronte"
            fileName={data.documentoFronte?.name}
            onUpload={(file) => onFileUpload('documentoFronte', file)}
            error={errors.documentoFronte}
          />
          <FileUpload
            label="Retro"
            fileName={data.documentoRetro?.name}
            onUpload={(file) => onFileUpload('documentoRetro', file)}
            error={errors.documentoRetro}
          />
        </div>
        </div>
      </section>

      {/* Abilitazione Guida */}
      <section className="form-section collapsible">
        <div className="section-header" onClick={() => toggleSection('abilitazione')}>
          <div>
            <h3 className="section-title">Abilitazione Guida</h3>
            <p className="section-note-inline">Facoltativo - Completabile in seguito</p>
          </div>
          {expandedSections.abilitazione ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
        
        <div className={`collapsible-content ${expandedSections.abilitazione ? 'expanded' : ''}`}>
          <div className="form-row">
          <Input
            type="text"
            name="numeroLicenza"
            placeholder="12345"
            value={data.numeroLicenza}
            onChange={onChange}
            error={errors.numeroLicenza}
            label="N. Licenza"
          />
          <div className="form-select-wrapper">
            <label className="input-label">Ente/Regione</label>
            <select name="enteRegione" value={data.enteRegione} onChange={onChange} className="form-select">
              <option value="">Seleziona</option>
              <option value="Lazio">Lazio</option>
              <option value="Lombardia">Lombardia</option>
              <option value="Campania">Campania</option>
              <option value="Piemonte">Piemonte</option>
            </select>
            {errors.enteRegione && <span className="input-error-text">{errors.enteRegione}</span>}
          </div>
        </div>

        <FileUpload
          label="Certificato"
          fileName={data.certificato?.name}
          onUpload={(file) => onFileUpload('certificato', file)}
          error={errors.certificato}
          fullWidth
        />

        <Input
          type="date"
          name="scadenzaCertificato"
          value={data.scadenzaCertificato}
          onChange={onChange}
          label="Scadenza (opzionale)"
        />
        </div>
      </section>

      {/* Consensi */}
      <section className="form-section">
        <h3 className="section-title">Consensi</h3>
        <div className="consents-container">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="privacy"
              checked={data.privacy}
              onChange={onChange}
              className="checkbox-input"
            />
            <span className="checkbox-text">
              Accetto la <a href="/privacy" className="link">Privacy Policy</a>*
            </span>
          </label>
          {errors.privacy && <span className="error-text">{errors.privacy}</span>}

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="termini"
              checked={data.termini}
              onChange={onChange}
              className="checkbox-input"
            />
            <span className="checkbox-text">
              Accetto i <a href="/terms" className="link">Termini e Condizioni</a>*
            </span>
          </label>
          {errors.termini && <span className="error-text">{errors.termini}</span>}

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="marketing"
              checked={data.marketing}
              onChange={onChange}
              className="checkbox-input"
            />
            <span className="checkbox-text">
              Accetto di ricevere comunicazioni marketing
            </span>
          </label>
        </div>
      </section>
    </div>
  );
};

// Step 2 Component - Buffer
const Step2Content = ({ selectedBuffer, onSelectBuffer }) => {
  const bufferOptions = ['15', '30', '45', '60'];

  return (
    <div className="step-content step-buffer">
      <h2 className="step-main-title">Buffer Default tra Appuntamenti</h2>
      <p className="step-description">
        Seleziona il tempo di buffer predefinito tra un appuntamento e l'altro
      </p>

      <div className="buffer-options">
        {bufferOptions.map(minutes => (
          <button
            key={minutes}
            className={`buffer-option ${selectedBuffer === minutes ? 'selected' : ''}`}
            onClick={() => onSelectBuffer(minutes)}
          >
            {minutes} minuti
          </button>
        ))}
      </div>
    </div>
  );
};

// Step 3 Component - Configurazioni
const Step3Content = ({ data, onChange }) => {
  return (
    <div className="step-content step-config">
      <h2 className="step-main-title">Configurazioni</h2>

      <section className="config-section">
        <label className="input-label">Lingua Interfaccia</label>
        <select 
          value={data.lingua} 
          onChange={(e) => onChange('lingua', e.target.value)} 
          className="form-select"
        >
          <option value="Italiano">Italiano</option>
          <option value="English">English</option>
          <option value="Español">Español</option>
          <option value="Français">Français</option>
        </select>
      </section>

      <section className="config-section">
        <h3 className="section-title">Preferenze Notifiche</h3>
        
        <div className="toggle-row">
          <span className="toggle-label">Notifiche Push</span>
          <button
            className={`toggle-button ${data.notifichePush ? 'active' : ''}`}
            onClick={() => onChange('notifichePush', !data.notifichePush)}
          >
            <span className="toggle-text">{data.notifichePush ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <div className="toggle-row">
          <span className="toggle-label">Promemoria Email</span>
          <button
            className={`toggle-button ${data.promemoriaEmail ? 'active' : ''}`}
            onClick={() => onChange('promemoriaEmail', !data.promemoriaEmail)}
          >
            <span className="toggle-text">{data.promemoriaEmail ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <div className="toggle-row">
          <span className="toggle-label">Aggiornamenti di Servizio</span>
          <button
            className={`toggle-button ${data.aggiornamentiServizio ? 'active' : ''}`}
            onClick={() => onChange('aggiornamentiServizio', !data.aggiornamentiServizio)}
          >
            <span className="toggle-text">{data.aggiornamentiServizio ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};

// File Upload Component
const FileUpload = ({ label, fileName, onUpload, error, fullWidth = false }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className={`file-upload-wrapper ${fullWidth ? 'full-width' : ''}`}>
      <label className="input-label">{label}</label>
      <div className="file-upload-container">
        <input
          type="file"
          onChange={handleFileChange}
          className="file-input"
          id={`file-${label}`}
          accept="image/*,application/pdf"
        />
        <label htmlFor={`file-${label}`} className="file-upload-button">
          <Upload size={18} />
          {fileName || 'Carica file'}
        </label>
      </div>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};

export default SignUpWizard;
