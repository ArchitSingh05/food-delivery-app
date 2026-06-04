import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();
  const handleRegister = async () => {
    const response = await fetch('http://localhost:8081/api/restaurants/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();
    if (response.ok) {
      setMessage('Registered successfully! Please wait for admin approval.');
    } else {
      setMessage('Registration failed. Try again.');
    }
  };

  return (
    <div>
      <h2>Register Restaurant</h2>
      <input 
        type="text" 
        placeholder="Restaurant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input 
        type="email" 
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input 
        type="password" 
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Register</button>
      {message && <p>{message}</p>}
      <p>Already have an account? <span onClick={() => navigate('/Login')} style={{cursor:'pointer', color:'blue'}}>Login here</span></p>
    </div>
  );
}

export default Register;