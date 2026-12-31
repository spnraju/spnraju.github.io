// src/components/ProfilePhoto.jsx
import React from 'react';

export default function ProfilePhoto() {
  return (
    <div style={{ 
      flex: '1', 
      display: 'flex', 
      justifyContent: 'center', 
      minWidth: '200px',
      position: 'relative'
    }}>
      {/* The Live GitHub Avatar Image Asset */}
      <img 
        src="https://avatars1.githubusercontent.com/u/33729221?v=4" 
        alt="Padmanabha Raju Sagi Profile Photo"
        style={{
          width: '140px', 
          height: '140px', 
          borderRadius: '50%', 
          objectFit: 'cover', 
          border: '4px solid var(--accent-blue)', 
          background: 'var(--bg-card)',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
        }}
      />
    </div>
  );
}
