// TermsAndConditions.js

// Author 
// Name: Rabina Shrestha
// Student ID: 22272810

import React from 'react';
import './style.css';

function TermsAndConditions() {
  return (
    <div className="terms-container">
      <h2 className="terms-title">Terms and Conditions</h2>
      <p className="terms-update">Last updated: April 2025</p>

      <p>
        Welcome to our Chat Application for Sentiment Analysis. By using our service, you agree to comply with the
        following terms and conditions:
      </p>

      <ol className="terms-list">
        <li><strong>Usage:</strong> You agree to use this platform only for lawful and ethical communication purposes.</li>
        <li><strong>Data Handling:</strong> Sentiment data collected from chat conversations is used solely for research, feature enhancement, and improving user experience. No personal or sensitive data is stored without consent.</li>
        <li><strong>Privacy:</strong> We respect your privacy. Personal identifiable information is not shared with third parties, except when required by law.</li>
        <li><strong>Accuracy:</strong> Sentiment results are AI-generated and may not always reflect actual emotional intent. Users should interpret them responsibly.</li>
        <li><strong>Account Security:</strong> You are responsible for maintaining the confidentiality of your login credentials.</li>
        <li><strong>Prohibited Use:</strong> Hate speech, harassment, or any form of abuse is strictly forbidden and may lead to account suspension.</li>
        <li><strong>Changes:</strong> We may update these terms occasionally. Continued use of the platform implies agreement to the latest terms.</li>
      </ol>

      <p>If you have any questions, feel free to contact us at: <a href="mailto:group6sentimenetanalysisproject@curtin.edu.au">group6sentimenetanalysisproject@curtin.edu.au</a></p>
    </div>
  );
}

export default TermsAndConditions;
