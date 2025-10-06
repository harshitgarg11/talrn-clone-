import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LoginPage.css'; 

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError('Please enter a valid email address.');
          return;
        }
        setError('');
        setStep(2);
      };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Mock login API call
        setTimeout(() => {
            if (password.length < 6) {
                setError('Password is too short.');
                setIsLoading(false);
            } else {
                console.log(`Login attempt for ${email} was successful.`);
                navigate('/success');
            }
        }, 1000);
    };
    
    return (
        <div className="login-page-container">
            <div className="login-box">
                <Link to="/"><img src="https://talrn.com/assets/img/newlogo.png" alt="Talrn Logo" className="login-logo" /></Link>
                
                {step === 1 && (
                    <>
                        <h2>Sign in to your account</h2>
                        <form onSubmit={handleEmailSubmit}>
                            <div className="input-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    autoFocus
                                />
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>
                                Continue
                            </button>
                        </form>
                        <p className="signup-prompt">
                            Don't have an account? <Link to="/join" className="signup-link">Sign up</Link>
                        </p>
                    </>
                )}

                {step === 2 && (
                    <>
                        <div className="profile-icon">
                            <span className="uil uil-user"></span>
                        </div>
                        <form onSubmit={handleLoginSubmit}>
                            <div className="input-group">
                                <label>Email</label>
                                <input type="email" value={email} disabled readOnly />
                            </div>
                            <div className="input-group">
                                <div className="label-row">
                                    <label>Password</label>
                                    <Link to="/#" className="forgot-password">Forgot password?</Link>
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    required
                                    autoFocus
                                />
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>
                                {isLoading ? 'Signing In...' : 'Sign In'}
                            </button>
                        </form>
                         <p className="signup-prompt">
                            Don't have an account? <Link to="/join" className="signup-link">Sign up</Link>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default LoginPage;

