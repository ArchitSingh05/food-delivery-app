import React, { useState } from 'react';
import AdminList from './components/AdminList';
import AdminForm from './components/AdminForm';
import './App.css';

function App() {
    const [refresh, setRefresh] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className={`app ${darkMode ? 'dark' : 'light'}`}>
            <div className="header">
                <h1>🍔 Admin Dashboard</h1>
                <div className="toggle">
                    ☀️
                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={darkMode}
                            onChange={() => setDarkMode(!darkMode)}
                        />
                        <span className="slider"></span>
                    </label>
                    🌙
                </div>
            </div>
            <AdminForm onAdminAdded={() => setRefresh(!refresh)} />
            <AdminList refresh={refresh} onAdminAdded={() => setRefresh(!refresh)} />
        </div>
    );
}

export default App;