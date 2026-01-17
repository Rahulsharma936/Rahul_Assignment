import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Settings</h1>
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <h3 style={{ margin: 0, marginBottom: '1rem' }}>Application Settings</h3>
                <p style={{ opacity: 0.7 }}>This page is restricted to Administrators only.</p>

                <div style={{ marginTop: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Theme Mode</label>
                    <select
                        value={theme}
                        onChange={(e) => toggleTheme(e.target.value)}
                        style={{ padding: '0.5rem', borderRadius: '4px', borderColor: '#ccc', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
                    >
                        <option value="light">Light Mode</option>
                        <option value="dark">Dark Mode</option>
                    </select>
                </div>

                <div style={{ marginTop: '1rem' }}>
                    <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Changes are applied immediately.</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;
