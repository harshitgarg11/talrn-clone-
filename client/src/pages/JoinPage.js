import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./JoinPage.css";

const JoinPage = () => {
  const [step, setStep] = useState(1); // 1 for form, 2 for OTP
  const [accountType, setAccountType] = useState("organisation");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const workEmail = e.target.elements.workEmail.value;
    if (!workEmail || !/\S+@\S+\.\S+/.test(workEmail)) {
        setError('Please provide a valid work email.');
        setIsLoading(false);
        return;
    }
    
    setEmail(workEmail);

    try {
        await axios.post('[https://talrn-clone-mv2m.onrender.com/api/join/send-otp](https://talrn-clone-mv2m.onrender.com/api/join/send-otp)', { email: workEmail });
        setIsLoading(false);
        setStep(2); // Move to OTP verification step
    } catch (err) {
        setIsLoading(false);
        setError(err.response?.data?.message || 'An error occurred. Please try again.');
    }
  };
  
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!otp || otp.length !== 6) {
        setError('Please enter a valid 6-digit OTP.');
        setIsLoading(false);
        return;
    }

    try {
        await axios.post('http://localhost:5001/api/join/verify-otp', { email, otp });
        navigate('/success');
    } catch (err) {
        setIsLoading(false);
        setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    }
  };


  const renderFormFields = () => {
    if (accountType === "organisation") {
      return (
        <>
          <div className="col-md-6">
            <input type="text" placeholder="First Name *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Last Name *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Job Title *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Organization *" required />
          </div>
          <div className="col-md-6">
            <input type="url" placeholder="Website *" required />
          </div>
          <div className="col-md-6 email-field">
            <input name="workEmail" type="email" placeholder="Work email *" required />
          </div>
          <div className="col-md-6">
            <input type="tel" placeholder="Phone number *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="City *" required />
          </div>
          <div className="col-md-6">
            <input
              type="text"
              placeholder="Corporate Registration Number *"
              required
            />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Referral code" />
          </div>
        </>
      );
    } else {
      // Individual
      return (
        <>
          <div className="col-md-6">
            <input type="text" placeholder="First Name *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Last Name *" required />
          </div>
          <div className="col-md-6">
            <input name="workEmail" type="email" placeholder="Work email *" required />
          </div>
          <div className="col-md-6">
            <input type="tel" placeholder="Phone number *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="City *" required />
          </div>
          <div className="col-md-6">
            <input type="text" placeholder="Referral code" />
          </div>
        </>
      );
    }
  };

  return (
    <div className="join-page">
      {/* Navbar */}
      <nav className="join-navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src="https://talrn.com/assets/img/newlogo.png"
              alt="Talrn Logo"
            />
          </Link>
          <div className="nav-actions">
            <a
              href="https://talrn.com/hire"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hire-dev-btn"
            >
              Hire iOS Dev
            </a>
            <Link to="/login" className="login-link">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container form-container">
        {step === 1 && (
          <>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-2">Create your Talrn Account</h2>
              <p className="text-muted w-75 mx-auto">
                Talrn is an exclusive network of the world’s top talent. We
                provide access to top companies and resources that can help
                accelerate your growth.
              </p>

              <div className="toggle-buttons my-4">
                <label
                  className={accountType === "organisation" ? "active" : ""}
                >
                  <input
                    type="radio"
                    name="accountType"
                    value="organisation"
                    checked={accountType === "organisation"}
                    onChange={() => setAccountType("organisation")}
                  />
                  <span>Organisation</span>
                </label>
                <label
                  className={accountType === "individual" ? "active" : ""}
                >
                  <input
                    type="radio"
                    name="accountType"
                    value="individual"
                    checked={accountType === "individual"}
                    onChange={() => setAccountType("individual")}
                  />
                  <span>Individual</span>
                </label>
              </div>
            </div>

            <form className="join-form" onSubmit={handleRegisterSubmit}>
              <div className="row g-3">{renderFormFields()}</div>
               {error && <p className="error-message text-center mt-3">{error}</p>}
              <div className="text-center mt-4">
                <button
                  type="submit"
                  className="btn btn-primary register-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Register"}
                </button>
              </div>
            </form>
          </>
        )}

        {step === 2 && (
          <div className="otp-container text-center">
            <h2 className="fw-bold mb-3">Check your email</h2>
            <p className="text-muted">
              We've sent a 6-digit code to <strong>{email}</strong>. The code expires shortly, so please enter it soon.
            </p>
            <form className="otp-form" onSubmit={handleVerifyOtp}>
                <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength="6"
                    required
                    autoFocus
                />
                {error && <p className="error-message mt-2">{error}</p>}
                <button type="submit" className="btn btn-primary register-btn mt-4" disabled={isLoading}>
                    {isLoading ? 'Verifying...' : 'Verify'}
                </button>
            </form>
             <button className="back-button" onClick={() => { setStep(1); setError(''); }}>
                Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinPage;

