import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import logo from '../assets/LogoUfficialeTrasp.png';
import './BackofficeLogin.css';

const BackofficeLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Rimuovi errore del campo quando l'utente inizia a digitare
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email richiesta';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email non valida';
    }

    if (!formData.password) {
      newErrors.password = 'Password richiesta';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La password deve essere di almeno 6 caratteri';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    // Simula chiamata API
    setTimeout(() => {
      console.log('Admin Login:', formData);
      setIsLoading(false);
      navigate('/backoffice/dashboard');
    }, 1000);
  };

  return (
    <div className="backoffice-login">
      <div className="backoffice-login-container">
        {/* Header */}
        <div className="backoffice-login-header">
          <div className="logo-container">
            <img src={logo} alt="Guidely Logo" className="logo" />
          </div>
          <div className="admin-badge">
            <Shield size={20} />
            <span>Area Amministrativa</span>
          </div>
          <h1 className="backoffice-title">Backoffice Guidely</h1>
          <p className="backoffice-subtitle">
            Accedi al pannello di controllo
          </p>
        </div>

        {/* Form */}
        <form className="backoffice-login-form" onSubmit={handleSubmit}>
          <Input
            type="email"
            name="email"
            placeholder="Email amministratore"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={Mail}
          />

          <div className="password-field">
            <Input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon={Lock}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Nascondi password' : 'Mostra password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            disabled={isLoading}
          >
            {isLoading ? 'Accesso in corso...' : 'Accedi al Backoffice'}
          </Button>
        </form>

        {/* Footer */}
        <div className="backoffice-login-footer">
          <p className="footer-text">
            Accesso riservato solo agli amministratori
          </p>
        </div>
      </div>
    </div>
  );
};

export default BackofficeLogin;
