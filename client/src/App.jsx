import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TransactionList from './components/TransactionList';
import FileUploader from './components/FileUploader';
import { Menu } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('transactions'); // 'transactions' | 'upload'
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/transactions');
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      console.error("Failed to fetch transactions", err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        toggle={() => setIsSidebarOpen(!isSidebarOpen)}
        currentPage={currentPage}
        setPage={setCurrentPage}
      />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', transition: 'margin-left 0.3s' }}>
        <header className="glass-panel" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', height: '64px' }}>
          {!isSidebarOpen && (
            <button onClick={() => setIsSidebarOpen(true)} className="btn" style={{ background: 'transparent', color: 'var(--text-secondary)', padding: 0, marginRight: '1rem' }}>
              <Menu size={24} />
            </button>
          )}
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>
            {currentPage === 'transactions' ? 'Transactions' : 'Import Data'}
          </h1>
        </header>

        <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          {currentPage === 'transactions' ? (
            <TransactionList transactions={transactions} />
          ) : (
            <FileUploader onUploadSuccess={() => {
              fetchTransactions();
              setCurrentPage('transactions');
            }} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
