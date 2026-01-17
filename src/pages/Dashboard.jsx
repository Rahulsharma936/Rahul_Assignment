import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const Dashboard = () => {
    const { user } = useAuth();
    const { leads, callLogs } = useData();

    // Quick stats based on tenant
    const tenantLeads = leads.filter(l => l.tenantId === user.tenantId);
    const tenantCalls = callLogs.filter(c => c.tenantId === user.tenantId);

    // Get recent calls logic (sort by date if possible, but for simplicity taking last added)
    // Since we add to end of array, simply reversing copy gives most recent
    const recentActivity = [...tenantCalls].reverse().slice(0, 3);

    return (
        <div>
            <h1 style={{ marginBottom: '1.5rem', fontSize: '1.75rem' }}>Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h3 style={{ margin: 0, color: 'var(--text-color)', fontSize: '0.9rem', opacity: 0.7 }}>Total Leads</h3>
                    <p style={{ fontSize: '2rem', margin: '0.5rem 0', fontWeight: 'bold', color: '#007bff' }}>{tenantLeads.length}</p>
                </div>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h3 style={{ margin: 0, color: 'var(--text-color)', fontSize: '0.9rem', opacity: 0.7 }}>Total Calls</h3>
                    <p style={{ fontSize: '2rem', margin: '0.5rem 0', fontWeight: 'bold', color: '#10b981' }}>{tenantCalls.length}</p>
                </div>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h3 style={{ margin: 0, color: 'var(--text-color)', fontSize: '0.9rem', opacity: 0.7 }}>Your Role</h3>
                    <p style={{ fontSize: '2rem', margin: '0.5rem 0', fontWeight: 'bold', textTransform: 'uppercase' }}>{user.role}</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Welcome, {user.name}</h2>
                    <p style={{ color: 'var(--text-color)', opacity: 0.8 }}>
                        You are logged into <strong>{user.tenantId === 'org_a' ? 'Organization A' : 'Organization B'}</strong>.
                        Use the sidebar to navigate to your assignments.
                    </p>
                </div>

                <div style={{ padding: '1.5rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Activity</h2>
                    {recentActivity.length > 0 ? (
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {recentActivity.map(call => (
                                <li key={call.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
                                    <strong>{call.leadName}</strong> - {call.outcome} <br />
                                    <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{call.date}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={{ opacity: 0.6 }}>No recent activity.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
