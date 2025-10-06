import React from 'react';
import './SuccessPage.css';

const SuccessPage = () => {
    return (
        <div className="success-container">
            <div className="success-box">
                <div className="success-icon">✓</div>
                <h2>Registration Successful!</h2>
                <p>Welcome to Talrn. You have been successfully registered.</p>
                <a href="/" className="home-link">Go to Homepage</a>
                 <p className="signup-prompt">
                    Don't have an account? <a href="/join" className="signup-link">Sign up</a>
                </p>
            </div>
        </div>
    );
};

export default SuccessPage;

