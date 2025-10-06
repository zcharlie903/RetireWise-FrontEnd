import React from 'react'

export default function NumberInput({ label, name, value, onChange, step = 'any', min = '0' }) {
  return (
    <label style={{ display: 'block', marginBottom: '10px' }}>
      <div style={{ fontSize: 14, marginBottom: 4 }}>{label}</div>
      <input
        type="number"
        name={name}
        value={value}
        step={step}
        min={min}
        onChange={onChange}
        style={{ padding: '8px 10px', width: '100%', border: '1px solid #ddd', borderRadius: 8 }}
      />
    </label>
  );
}
