import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [restaurant, setRestaurant] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('restaurant'));
    setRestaurant(data);
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {restaurant && (
        <div>
          <p>Name: {restaurant.name}</p>
          <p>Email: {restaurant.email}</p>
          <p>Status: {restaurant.status}</p>
        </div>
      )}
      <button onClick={() => navigate('/menu')}>Manage Menu</button>
    </div>
  );
}

export default Dashboard;