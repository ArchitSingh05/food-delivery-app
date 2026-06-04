import React, { useState, useEffect } from 'react';
import './AdminList.css';
import API_BASE_URL from '../config';

export default function AdminList(props) {
    const [admins, setAdmins] = useState([]);

    useEffect(() => {
       fetch(`${API_BASE_URL}/admin`)
            .then(response => response.json())
            .then(data => setAdmins(data))
            .catch(error => console.error('Error fetching admins:', error));
    }, [props.refresh]);

    const deleteAdmin = (id) => {
       fetch(`${API_BASE_URL}/admin/${id}`, {
            method: 'DELETE'
        })
        .then((response) => {
            if (response.ok) {
                props.onAdminAdded();
            }
        })
        .catch(error => console.error('Error deleting admin:', error));
    };

    return (
        <div className="list-card">
            <h2>👥 Admin List</h2>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {admins.map(admin => (
                        <tr key={admin.id}>
                            <td>{admin.id}</td>
                            <td>{admin.name}</td>
                            <td>{admin.email}</td>
                            <td>{admin.role}</td>
                            <td>
                                <button className="btn-danger"
                                    onClick={() => deleteAdmin(admin.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}