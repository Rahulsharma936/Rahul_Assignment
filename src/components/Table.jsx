import React from 'react';

export const Table = ({ columns, data, actions }) => {
    return (
        <div style={{ overflowX: 'auto', border: '1px solid #ddd', borderRadius: '8px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #ddd' }}>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', color: '#666' }}>
                                {col.label}
                            </th>
                        ))}
                        {actions && <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((row) => (
                            <tr key={row.id} style={{ borderBottom: '1px solid #eee' }}>
                                {columns.map((col) => (
                                    <td key={col.key} style={{ padding: '12px', fontSize: '14px', color: '#333' }}>
                                        {row[col.key]}
                                    </td>
                                ))}
                                {actions && (
                                    <td style={{ padding: '12px' }}>
                                        {actions(row)}
                                    </td>
                                )}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length + (actions ? 1 : 0)} style={{ padding: '24px', textAlign: 'center', color: '#888' }}>
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
