import { useState } from "react";
import { FaCheck, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import "./App.css";

export default function App() {
  // Track what the user types in the password field
  const [password, setPassword] = useState("");

  // Track whether the password is visible or hidden
  const [showPassword, setShowPassword] = useState(false);

  // Run each rule against the current password
  // Each check returns true or false
  const checks = {
    minLength: password.length >= 8,           // at least 8 characters
    hasUppercase: /[A-Z]/.test(password),      // at least one capital letter
    hasLowercase: /[a-z]/.test(password),      // at least one lowercase letter
    hasNumber: /\d/.test(password),            // at least one number
    hasSpecialChar: /[^A-Za-z0-9]/.test(password), // at least one symbol
  };

  const rules = [
    { label: "At least 8 characters", passed: checks.minLength },
    { label: "One uppercase letter", passed: checks.hasUppercase },
    { label: "One lowercase letter", passed: checks.hasLowercase },
    { label: "One number", passed: checks.hasNumber },
    { label: "One special character", passed: checks.hasSpecialChar },
  ];

  // Count how many checks passed (true = 1, false = 0)
  // score will be a number between 0 and 5
  const score = Object.values(checks).filter(Boolean).length;

  // Decide the strength label based on the score
  let strength = "Enter password";

  if (password.length > 0) {
    if (score <= 2) {
      strength = "Weak";
    } else if (score <= 4) {
      strength = "Medium";
    } else {
      strength = "Strong";
    }
  }

  // Convert strength label to a CSS class
  // e.g. "Enter password" → "enter-password", "Strong" → "strong"
  const strengthClass = strength.toLowerCase().replace(" ", "-");

  return (
    <div className="container">
      <div className="card">
        <h2>Create Password</h2>

        {/* Password input with show/hide toggle button */}
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"} // switches between visible and hidden
            value={password}
            
            onChange={(e) => setPassword(e.target.value)} // update state on every keystroke
            placeholder="Enter password"
            className="password-input"
          />

          {/* Toggle button — flips showPassword between true and false */}
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {/* Show different icon depending on visibility state */}
            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
          </button>
        </div>

        {/* Display the current strength label */}
        <div className="strength-row">
          <span>Strength:</span>
          <span className="strength-value">{strength}</span>
        </div>

        {/* Progress bar — 5 segments, filled based on score */}
        <div className={`progress-track ${strengthClass}`}>
          {[1, 2, 3, 4, 5].map((segment) => (
            <span
              key={segment}
              // fill this segment if the score has reached it
              className={`progress-segment ${score >= segment ? "filled" : ""}`}
            ></span>
          ))}
        </div>

        {/* Checklist — each rule shows a tick when it passes */}
        <ul className="rules-list">
          {rules.map((rule) => (
            <li key={rule.label} className={rule.passed ? "valid" : "invalid"}>
              <span className="rule-icon" aria-hidden="true">
                {rule.passed && <FaCheck />}
              </span>
              <span className="rule-text">{rule.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
