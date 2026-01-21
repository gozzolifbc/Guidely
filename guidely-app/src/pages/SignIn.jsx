import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import logo from '../assets/LogoUfficialeTrasp.png';
import './SignIn.css';

const SignIn = () => {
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
    // Clear error when user starts typing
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
      newErrors.email = 'Email è richiesta';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email non valida';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password è richiesta';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password deve essere almeno 6 caratteri';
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
    
    // Simulate API call
    setTimeout(() => {
      console.log('Sign in with:', formData);
      setIsLoading(false);
      // Here you would handle the actual authentication
      // and redirect to the main app
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Handle social login
  };

  return (
    <div className="signin-page">
      <div className="signin-container">
        {/* Header */}
        <div className="signin-header">
          <div className="logo-container">
            <div className="logo">
              <img src={logo} alt="Guidely Logo" />
            </div>
          </div>
          <h1 className="signin-title">Benvenuto in Guidely</h1>
            <p className="signin-subtitle">
              Guide Management Simplified
            </p>
        </div>

        {/* Form */}
        <form className="signin-form" onSubmit={handleSubmit}>
          <Input
            type="email"
            name="email"
            placeholder="Inserisci la tua email"
            value={formData.email}
            onChange={handleChange}
            icon={<Mail size={20} />}
            error={errors.email}
            label="Email"
          />

          <div className="password-input-wrapper">
            <Input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Inserisci la tua password"
              value={formData.password}
              onChange={handleChange}
              icon={<Lock size={20} />}
              error={errors.password}
              label="Password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="forgot-password-container">
            <a href="/forgot-password" className="forgot-password-link">
              Hai dimenticato la password?
            </a>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            fullWidth
            disabled={isLoading}
          >
            {isLoading ? 'Accesso in corso...' : 'Accedi'}
          </Button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span className="divider-text">Oppure continua con</span>
        </div>

        {/* Social Login */}
        <div className="social-login">
          <button 
            className="social-button"
            onClick={() => handleSocialLogin('google')}
            type="button"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M19.6 10.227c0-.709-.064-1.39-.182-2.045H10v3.868h5.382a4.6 4.6 0 01-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35z" fill="#4285F4"/>
              <path d="M10 20c2.7 0 4.964-.895 6.618-2.423l-3.232-2.509c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.595-4.123H1.064v2.59A9.996 9.996 0 0010 20z" fill="#34A853"/>
              <path d="M4.405 11.9c-.2-.6-.314-1.24-.314-1.9 0-.66.114-1.3.314-1.9V5.51H1.064A9.996 9.996 0 000 10c0 1.614.386 3.14 1.064 4.49l3.34-2.59z" fill="#FBBC05"/>
              <path d="M10 3.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C14.959.99 12.695 0 10 0 6.09 0 2.71 2.24 1.064 5.51l3.34 2.59C5.19 5.736 7.395 3.977 10 3.977z" fill="#EA4335"/>
            </svg>
            <span>Google</span>
          </button>

          <button 
            className="social-button"
            onClick={() => handleSocialLogin('apple')}
            type="button"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.762 15.596c-.362.827-.537 1.195-1.004 1.927-.651.102-1.098 1.5-2.044 1.496-.852-.003-1.13-.497-2.107-.492-.977.005-1.278.498-2.13.492-1.19-.008-1.747-1.568-2.398-2.42-1.825-2.388-2.018-5.193-.89-6.685.8-1.06 2.062-1.682 3.223-1.682.85 0 1.386.174 2.09.174.67 0 1.08-.176 1.826-.176 1.062 0 2.161.578 2.953 1.577-2.596 1.426-2.175 5.137.48 5.79z" fill="currentColor"/>
              <path d="M12.93 3.138c.581-.725.999-1.736.844-2.755-.916.073-2.006.634-2.648 1.398-.573.681-1.047 1.714-.865 2.714.972.025 1.971-.532 2.669-1.357z" fill="currentColor"/>
            </svg>
            <span>Apple</span>
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="signup-prompt">
          <p>
            Non hai un account?{' '}
            <a href="/signup" className="signup-link">
              Registrati
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
