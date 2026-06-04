import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const API_BASE_URL = "https://food-delivery-restaurant-353860221572.us-central1.run.app";

export default API_BASE_URL;
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

const handleLogin = async () => {
    const response = await fetch(`${API_BASE_URL}/api/restaurants/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('restaurant', JSON.stringify(data));
      navigate('/dashboard');
    } else {
      setMessage('Invalid email or password.');
    }
  };
  
  return (
    <div>
      <h2>Login</h2>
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
      <button onClick={handleLogin}>Login</button>
      {message && <p>{message}</p>}
      <p>Don't have an account? <span onClick={() => navigate('/register')} style={{cursor:'pointer', color:'blue'}}>Register here</span></p>
    </div>
  );
}

export default Login;