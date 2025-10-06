import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css'; 

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [step, setStep] = useState(1); // 1: Email, 2: Password, 3: Forgot Email, 4: Forgot OTP, 5: New Password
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

        try {
            await axios.post('https://talrn-clone-mv2m.onrender.com/api/login', { email, password });
            console.log(`Login attempt for ${email} was successful.`);
            navigate('/success');
        } catch (err) {
            setIsLoading(false);
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        }
    };
    
    const handleForgotPasswordSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await axios.post('https://talrn-clone-mv2m.onrender.com/api/login/forgot-password', { email });
            setIsLoading(false);
            setStep(4); // Move to OTP verification
        } catch (err) {
            setIsLoading(false);
            setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
        }
    };

    const handleResetOtpVerify = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await axios.post('https://talrn-clone-mv2m.onrender.com/api/login/verify-otp', { email, otp });
            setIsLoading(false);
            setStep(5); // Move to new password step
        } catch (err) {
            setIsLoading(false);
            setError(err.response?.data?.message || 'Invalid OTP.');
        }
    };

    const handleNewPasswordSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }
        setError('');
        setIsLoading(true);

        try {
            await axios.post('https://talrn-clone-mv2m.onrender.com/api/login/reset-password', { email, password: newPassword });
            // On success, redirect to the initial login step with a success message (optional)
            setIsLoading(false);
            setStep(1);
            setEmail('');
            // You might want a success message here, e.g., using a state `setSuccess('Password reset successfully!')`
            alert('Password has been reset successfully! Please log in.');
        } catch (err) {
            setIsLoading(false);
            setError(err.response?.data?.message || "Failed to reset password.");
        }
    };
    
    const renderStep = () => {
        switch (step) {
            case 1: // Initial Email Step
                return (
                    <>
                        <h2>Sign in to your account</h2>
                        <form onSubmit={handleEmailSubmit}>
                            <div className="input-group">
                                <label>Email</label>
                                <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus/>
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn">Continue</button>
                        </form>
                        <p className="signup-prompt">Don't have an account? <Link to="/join" className="signup-link">Sign up</Link></p>
                    </>
                );
            case 2: // Password Step
                return (
                     <>
                        <div className="profile-icon"><span className="uil uil-user"></span></div>
                        <form onSubmit={handleLoginSubmit}>
                            <div className="input-group"><label>Email</label><input type="email" value={email} disabled readOnly /></div>
                            <div className="input-group">
                                <div className="label-row">
                                    <label>Password</label>
                                    <a href="/#" className="forgot-password" onClick={(e) => { e.preventDefault(); setStep(3); setError('');}}>Forgot password?</a>
                                </div>
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required autoFocus/>
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>{isLoading ? 'Signing In...' : 'Sign In'}</button>
                        </form>
                        <p className="signup-prompt">Don't have an account? <Link to="/join" className="signup-link">Sign up</Link></p>
                    </>
                );
            case 3: // Forgot Password Email Step
                 return (
                    <>
                        <h2>Reset your password</h2>
                        <p className="text-muted">Enter your email to receive a verification code.</p>
                        <form onSubmit={handleForgotPasswordSubmit}>
                            <div className="input-group">
                                <label>Email</label>
                                <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus/>
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>{isLoading ? 'Sending...' : 'Send Code'}</button>
                        </form>
                        <a href="/#" className="back-link" onClick={(e) => { e.preventDefault(); setStep(1); setError('');}}>Back to login</a>
                    </>
                );
            case 4: // OTP Verification Step
                return (
                    <>
                        <h2>Check your email</h2>
                        <p className="text-muted">We sent a 6-digit code to <strong>{email}</strong>.</p>
                        <form onSubmit={handleResetOtpVerify}>
                            <input type="text" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength="6" required autoFocus/>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>{isLoading ? 'Verifying...' : 'Verify'}</button>
                        </form>
                        <a href="/#" className="back-link" onClick={(e) => { e.preventDefault(); setStep(3); setError('');}}>Back</a>
                    </>
                );
            case 5: // New Password Step
                 return (
                    <>
                        <h2>Set a new password</h2>
                        <form onSubmit={handleNewPasswordSubmit}>
                            <div className="input-group">
                                <label>New Password</label>
                                <input type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required autoFocus/>
                            </div>
                             <div className="input-group">
                                <label>Confirm New Password</label>
                                <input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/>
                            </div>
                            {error && <p className="error-message">{error}</p>}
                            <button type="submit" className="continue-btn" disabled={isLoading}>{isLoading ? 'Saving...' : 'Reset Password'}</button>
                        </form>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-box">
                <Link to="/"><img src="https://talrn.com/assets/img/newlogo.png" alt="Talrn Logo" className="login-logo" /></Link>
                {renderStep()}
            </div>
        </div>
    );
};

export default LoginPage;

