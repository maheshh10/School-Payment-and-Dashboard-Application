import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.access_token);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md">
      <h2 className="text-xl mb-4">Login</h2>
      <div>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" required />
      </div>
      <div>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" required />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
