import React, { useState } from 'react';
import API_BASE_URL from '../config';
import './AdminForm.css';

function AdminForm(props) {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: ''
    });
    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (!formData.role) newErrors.role = 'Role is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
       fetch(`${API_BASE_URL}/admin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(() => {
            props.onAdminAdded();
            setFormData({ name: '', email: '', password: '', role: '' });
            setErrors({});
        })
        .catch(error => console.error('Error:', error));
    };

    return (
        <div className="form-card">
            <h2>➕ Add Admin</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})} />
                        {errors.name && <span className="error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})} />
                        {errors.password && <span className="error">{errors.password}</span>}
                    </div>
                    <div className="form-group">
                        <label>Role</label>
                        <input type="text" value={formData.role}
                            onChange={(e) => setFormData({...formData, role: e.target.value})} />
                        {errors.role && <span className="error">{errors.role}</span>}
                    </div>
                </div>
                <button className="btn-primary" type="submit">Add Admin</button>
            </form>
        </div>
    );
}

export default AdminForm;