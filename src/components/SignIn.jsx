import React, { useState } from 'react';
import { demoAccounts, allowedEmails } from '../utils/data';

export default function SignIn({ onSignIn, onToast }) {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleSignIn = async () => {
    const newErrors = {};
    let ok = true;

    if (!email) {
      newErrors.email = true;
      newErrors.emailMsg = 'Enter your email address.';
      ok = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        newErrors.email = true;
        newErrors.emailMsg = 'Please enter a valid email format (e.g. name@company.com).';
        ok = false;
      }
    }

    if (!ok) {
      setErrors(newErrors);
      return;
    }

    setIsSigningIn(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSigningIn(false);

    const trimmedEmail = email.trim().toLowerCase();
    if (!allowedEmails.includes(trimmedEmail)) {
      setErrors({ auth: true, email: true });
      return;
    }

    // Look up the full account object so name, role, company are available downstream
    const account = demoAccounts.find(a => a.email === trimmedEmail);
    const user = account
      ? { email: account.email, name: account.name, company: account.company, role: account.role }
      : { email: trimmedEmail, name: trimmedEmail, company: '', role: '' };
    onSignIn(user);
    onToast('Signed in successfully');
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setErrors({});
  };

  return (
    <div id="signin-screen">
      <div className="signin-card">
        <div className="brand-row">
          <div className="brand-mark">N</div>
          <div className="brand-name">NimbusDesk</div>
        </div>
        <h1>AI Support Copilot</h1>
        <p className="sub">Sign in to your workspace to try the retrieval‑augmented Tier‑1 deflection prototype.</p>

        <div className="field">
          <label htmlFor="in-email">Email</label>
          <input
            id="in-email"
            type="email"
            placeholder="you@company.com"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? 'invalid' : ''}
          />
          <div className={`field-error ${errors.email && !errors.auth ? 'show' : ''}`} id="err-email">
            {errors.emailMsg || 'Enter your email address.'}
          </div>
        </div>

        <div className={`field-error ${errors.auth ? 'show' : ''}`} id="err-auth" style={{ margin: '-6px 0 16px' }}>
          Incorrect email. Try one of the demo accounts below.
        </div>

        <button className="btn btn-primary" onClick={handleSignIn} disabled={isSigningIn}>
          {isSigningIn ? (
            <>
              <span className="spinner" /> Signing in...
            </>
          ) : (
            'Sign in to workspace'
          )}
        </button>

        <div className="demo-accounts">
          <div className="demo-accounts-title">Demo accounts</div>
          {demoAccounts.map((account) => (
            <div key={account.email} className="demo-acct-row" onClick={() => fillDemo(account.email)}>
              <span>{account.email}</span>
              <span className="demo-tag">{account.role.split(' ')[0]}</span>
            </div>
          ))}
          <div className="demo-pw">
            Click any demo email above to auto‑fill, then press Sign in.
          </div>
        </div>

        <p className="signin-foot">
          Credentials are checked against a small demo list stored in this page's JavaScript — nothing is sent to a server. This is a stand‑in for real authentication, not a production login.
        </p>
      </div>
    </div>
  );
}
