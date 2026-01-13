import React from 'react';
import './spinner.css';

// Add size prop with a default value of 'medium'
const Spinner: React.FC<{ size?: 'small' | 'medium' | 'large' }> = ({ size = 'medium' }) => {
  return (
    // Add size class to the container
    <div className={`spinner-container spinner-${size}`}>
      <div className="spinner"></div>
    </div>
  );
};

export default Spinner;
