import React from 'react';
import { Home, Upload, ChevronLeft, ChevronRight, PieChart } from 'lucide-react';

const Sidebar = ({ isOpen, toggle, currentPage, setPage }) => {
    const width = isOpen ? '240px' : '72px';

    const navItems = [
        { id: 'transactions', label: 'Transactions', icon: Home },
        { id: 'upload', label: 'Import Data', icon: Upload },
    ];

    return (
        <aside style={{
            width,
            height: '100vh',
            background: 'var(--text-primary)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0
        }}>
            <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{
                    width: '32px', height: '32px', background: 'var(--accent-primary)',
                    borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                    <PieChart size={20} color="white" />
                </div>
                {isOpen && <span style={{ fontWeight: 700, fontSize: '1.1rem', whiteSpace: 'nowrap' }}>Clarity</span>}
            </div>

            <nav style={{ padding: '1rem', flex: 1 }}>
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setPage(item.id)}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem',
                            marginBottom: '0.5rem',
                            borderRadius: '8px',
                            border: 'none',
                            background: currentPage === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                            color: currentPage === item.id ? 'white' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            justifyContent: isOpen ? 'flex-start' : 'center'
                        }}
                    >
                        <item.icon size={20} />
                        {isOpen && <span style={{ fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{item.label}</span>}
                    </button>
                ))}
            </nav>

            <button
                onClick={toggle}
                style={{
                    position: 'absolute',
                    bottom: '2rem',
                    right: isOpen ? '1rem' : '50%',
                    transform: isOpen ? 'none' : 'translateX(50%)',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: 'white',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                }}
            >
                {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
        </aside>
    );
};

export default Sidebar;
