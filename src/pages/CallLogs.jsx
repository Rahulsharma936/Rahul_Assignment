
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Table } from '../components/Table';

const CallLogs = () => {
    const { user } = useAuth();
    const { callLogs, addCallLog } = useData();

    // New Call Log Form State
    const [showForm, setShowForm] = useState(false);
    const [leadName, setLeadName] = useState('');
    const [duration, setDuration] = useState('');
    const [outcome, setOutcome] = useState('Interested');

    const filteredLogs = callLogs.filter(c => c.tenantId === user.tenantId);

    const columns = [
        { key: 'leadName', label: 'Lead Name' },
        { key: 'date', label: 'Date/Time' },
        { key: 'duration', label: 'Duration' },
        { key: 'outcome', label: 'Outcome' },
    ];

    const handleAddCall = (e) => {
        e.preventDefault();
        if (!leadName) return;

        const newLog = {
            tenantId: user.tenantId,
            leadName,
            date: new Date().toLocaleString(),
            duration: duration || '0m',
            outcome
        };

        addCallLog(newLog);

        // Reset
        setLeadName('');
        setDuration('');
        setOutcome('Interested');
        setShowForm(false);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Call Logs</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    {showForm ? 'Cancel' : '+ Log Call'}
                </button>
            </div>

            {showForm && (
                <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3 style={{ marginTop: 0 }}>Log New Call</h3>
                    <form onSubmit={handleAddCall} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Lead Name</label>
                            <input
                                type="text"
                                value={leadName}
                                onChange={e => setLeadName(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Duration</label>
                            <input
                                type="text"
                                value={duration}
                                onChange={e => setDuration(e.target.value)}
                                placeholder="e.g. 5m 30s"
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Outcome</label>
                            <select
                                value={outcome}
                                onChange={e => setOutcome(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                            >
                                <option value="Interested">Interested</option>
                                <option value="Not Interested">Not Interested</option>
                                <option value="Follow Up">Follow Up</option>
                                <option value="Voicemail">Voicemail</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                            Save Log
                        </button>
                    </form>
                </div>
            )}

            <Table columns={columns} data={filteredLogs} />
            {filteredLogs.length === 0 && (
                <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>No call logs found. Click "+ Log Call" to create one.</p>
            )}
        </div>
    );
};

export default CallLogs;
