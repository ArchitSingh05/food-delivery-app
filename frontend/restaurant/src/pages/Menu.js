import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const navigate = useNavigate();

  const restaurant = JSON.parse(localStorage.getItem('restaurant'));

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const response = await fetch(`http://localhost:8081/api/restaurants/${restaurant.id}/menu`);
    const data = await response.json();
    setMenuItems(data);
  };

  const handleAddItem = async () => {
    const response = await fetch(`http://localhost:8081/api/restaurants/${restaurant.id}/menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, price })
    });
    if (response.ok) {
      setName('');
      setPrice('');
      fetchMenu();
    }
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8081/api/restaurants/${restaurant.id}/menu/${id}`, {
      method: 'DELETE'
    });
    fetchMenu();
  };

  return (
    <div>
      <h2>Menu</h2>
      <input
        type="text"
        placeholder="Item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAddItem}>Add Item</button>

      <h3>Current Menu</h3>
      {menuItems.map((item) => (
        <div key={item.id}>
          <span>{item.name} - ₹{item.price}</span>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Menu;