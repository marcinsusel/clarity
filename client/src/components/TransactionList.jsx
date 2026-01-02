import React from 'react';
import { format } from 'date-fns';

const TransactionList = ({ transactions }) => {
    if (transactions.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                <h3 style={{ margin: '0 0 1rem 0' }}>No transactions found</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Upload a CSV file to get started.</p>
            </div>
        );
    }

    return (
        <div className="card animate-fade-in" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Currency</th>
                        <th style={{ textAlign: 'right' }}>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((tx) => (
                        <tr key={tx.id}>
                            <td>{format(new Date(tx.date), 'MMM d, yyyy')}</td>
                            <td>
                                <span style={{ fontWeight: 500 }}>{tx.description}</span>
                            </td>
                            <td>
                                <span style={{
                                    background: '#f1f5f9', color: '#475569',
                                    padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem'
                                }}>
                                    {tx.category}
                                </span>
                            </td>
                            <td>{tx.currency}</td>
                            <td style={{
                                textAlign: 'right',
                                color: tx.amount < 0 ? 'var(--text-primary)' : 'var(--success)',
                                fontWeight: 600
                            }}>
                                {/* Assuming basic amount formatting for now */}
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: tx.currency }).format(tx.amount)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionList;
