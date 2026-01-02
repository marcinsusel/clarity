import React, { useState } from 'react';
import { UploadCloud, CheckCircle, AlertCircle } from 'lucide-react';

const FileUploader = ({ onUploadSuccess }) => {
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const uploadFile = async (file) => {
        setUploading(true);
        setError('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('http://localhost:3000/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Upload failed');

            const data = await res.json();
            setTimeout(() => { // Small delay for UX
                setUploading(false);
                onUploadSuccess();
            }, 800);

        } catch (err) {
            setError('Failed to upload. Please ensure your CSV format is correct.');
            setUploading(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            uploadFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            uploadFile(e.target.files[0]);
        }
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Import Transactions</h2>

            <div
                className="card"
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                style={{
                    border: '2px dashed',
                    borderColor: dragActive ? 'var(--accent-primary)' : 'var(--border-light)',
                    background: dragActive ? '#eff6ff' : 'var(--bg-panel)',
                    padding: '4rem 2rem',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    cursor: 'pointer'
                }}
            >
                <input
                    type="file"
                    id="csv-upload"
                    accept=".csv"
                    onChange={handleChange}
                    style={{ display: 'none' }}
                />

                <label htmlFor="csv-upload" style={{ width: '100%', height: '100%', cursor: 'pointer', display: 'block' }}>
                    {uploading ? (
                        <div style={{ color: 'var(--accent-primary)' }}>
                            <UploadCloud size={48} className="animate-pulse" />
                            <h3 style={{ marginTop: '1rem' }}>Uploading...</h3>
                        </div>
                    ) : error ? (
                        <div style={{ color: 'var(--danger)' }}>
                            <AlertCircle size={48} />
                            <h3 style={{ marginTop: '1rem' }}>{error}</h3>
                            <p>Click to try again</p>
                        </div>
                    ) : (
                        <div style={{ color: 'var(--text-secondary)' }}>
                            <UploadCloud size={48} style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }} />
                            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>Click to upload or drag & drop</h3>
                            <p style={{ margin: 0 }}>CSV files only</p>
                        </div>
                    )}
                </label>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h3>Format Guide</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    Your CSV file should have the following headers: <br />
                    <code style={{ background: '#e2e8f0', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>date, description, amount, currency, category</code>
                </p>
            </div>
        </div>
    );
};

export default FileUploader;
