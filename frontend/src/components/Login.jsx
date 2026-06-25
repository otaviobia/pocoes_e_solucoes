import { useState } from 'react';

function Login({ onLoginSuccess }) {
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
      headers: { 'Content-Type': 'application/json' }
    });
    
    const data = await response.json();

    if (response.ok && data.token) {
      localStorage.setItem('token', data.token);
      onLoginSuccess();
    } else {
      alert('Senha incorreta ou erro no servidor');
    }
  };

  return (
    <div className='flex flex-col gap-2 justify-center items-center p-2'>
      <h1 className='text-2xl'>Acesso administração</h1>
      <form className='flex gap-2' onSubmit={handleLogin}>
        <input 
          className='p-2 bg-roxo'
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Digite a senha" 
        />
        <button className="bg-destaque p-2" type="submit">Entrar no Painel</button>
      </form>
      <p className='text-gray-400'>Notas de dev: a senha é <strong>merigold123</strong></p>
    </div>
  );
}

export default Login;