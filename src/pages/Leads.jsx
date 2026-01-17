
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Table } from '../components/Table';

const Leads = () => {
    const { user } = useAuth();
    const { leads, addLead } = useData();
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // New Lead Form State
    const [showForm, setShowForm] = useState(false);
    const [newLeadName, setNewLeadName] = useState('');
    const [newLeadPhone, setNewLeadPhone] = useState('');
    const [newLeadStatus, setNewLeadStatus] = useState('New');

    // Filter by Tenant AND Status AND Search Term
    const filteredLeads = leads.filter(l => {
        const isTenantMatch = l.tenantId === user.tenantId;
        const isStatusMatch = filter === 'All' || l.status === filter;
        const isSearchMatch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            l.phone.includes(searchTerm);
        return isTenantMatch && isStatusMatch && isSearchMatch;
    });

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'phone', label: 'Phone' },
        { key: 'status', label: 'Status' },
    ];

    // RBAC: Only Admin can perform actions
    const renderActions = (row) => {
        if (user.role !== 'admin') return <span style={{ color: '#999', fontSize: '0.8rem' }}>View Only</span>;
        return (
            <button
                style={{ padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer', backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px' }}
                onClick={() => alert(`Edit Lead: ${row.name} (Mock Action)`)}
            >
                Edit
            </button>
        );
    };

    const handleAddLead = (e) => {
        e.preventDefault();
        if (!newLeadName || !newLeadPhone) return;

        const newLead = {
            tenantId: user.tenantId,
            name: newLeadName,
            phone: newLeadPhone,
            status: newLeadStatus
        };

        addLead(newLead);

        // Reset and close form
        setNewLeadName('');
        setNewLeadPhone('');
        setNewLeadStatus('New');
        setShowForm(false);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Leads</h1>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        {showForm ? 'Cancel' : '+ Add Lead'}
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Search name or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', minWidth: '200px' }}
                    />
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                    >
                        <option value="All">All Statuses</option>
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Closed">Closed</option>
                    </select>
                </div>
            </div>

            {showForm && (
                <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3 style={{ marginTop: 0 }}>New Lead</h3>
                    <form onSubmit={handleAddLead} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Name</label>
                            <input
                                type="text"
                                value={newLeadName}
                                onChange={e => setNewLeadName(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Phone</label>
                            <input
                                type="text"
                                value={newLeadPhone}
                                onChange={e => setNewLeadPhone(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Status</label>
                            <select
                                value={newLeadStatus}
                                onChange={e => setNewLeadStatus(e.target.value)}
                                style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                            >
                                <option value="New">New</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                            Save Lead
                        </button>
                    </form>
                </div>
            )}

            <Table
                columns={columns}
                data={filteredLeads}
                actions={renderActions}
            />
            {filteredLeads.length === 0 && (
                <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>No leads found. Click "+ Add Lead" to create one.</p>
            )}
        </div>
    );
};

export default Leads;
