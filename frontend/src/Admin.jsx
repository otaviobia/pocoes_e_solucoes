import AdminProductCard from './components/AdminProductCard'
import { useNavigate } from 'react-router'
import './App.css'
import { useEffect, useState } from 'react'

function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
  name: '',
  description: '',
  image: '',
  price: ''
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
  const getData = async () => {
    const response = await fetch(`http://localhost:3000/products`);
    const data = await response.json(); 
    setProducts(data);
  };
  
  getData();
  }, []);

  const handleLogout = () => {
  localStorage.removeItem('token');
  window.location.href = '/';
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Tem certeza que deseja excluir este produto?");
  if (!confirmDelete) return;

  try {
    const response = await fetch(`http://localhost:3000/products/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
    });

    if (response.status === 204) {
    setProducts(products.filter((p) => p.id !== id));
    } else {
    alert("Erro ao excluir o produto. Verifique seu token.");
    }
  } catch (error) {
    console.error("Erro na requisição:", error);
  }
  };

  const handleCreate = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(`http://localhost:3000/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(newProduct)
    });

    if (response.status === 201) {
    const createdProduct = await response.json();
    setProducts([...products, createdProduct]);
    setIsModalOpen(false);
    setNewProduct({ name: '', description: '', image: '', price: '' });
    } else {
    alert("Erro ao criar produto.");
    }
  } catch (error) {
    console.error("Erro na requisição:", error);
  }
  };

  return (
  <div className="w-full flex flex-col items-center text-center relative">
  <header className="w-full flex flex-col md:flex-row justify-between items-center p-4 gap-4 md:gap-0 bg-roxo text-white shadow-md relative">
    <h1 className='text-4xl font-oldlondon static md:absolute md:left-1/2 md:-translate-x-1/2'>
      Admin
    </h1>

    <button 
      onClick={() => setIsModalOpen(true)}
      className="bg-destaque hover:bg-orange-600 px-4 py-2 font-bold cursor-pointer transition-colors w-full md:w-auto"
    >
      + Criar Produto
    </button>

    <span className='flex flex-col sm:flex-row gap-2 w-full md:w-auto'>
        <button 
          onClick={() => navigate('/')}
          className="bg-destaque hover:bg-orange-600 px-4 py-2 font-bold cursor-pointer transition-colors w-full sm:w-auto"
        >
          Página Principal
        </button>
        <button 
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 font-bold cursor-pointer transition-colors w-full sm:w-auto"
        >
          Sair
        </button>
    </span>
  </header>

    <main className='flex flex-col justify-center items-center w-full max-w-full lg:max-w-3/5 m-3 p-3 gap-3'>
    <article className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
      {products?.map((p) => (
      <AdminProductCard 
        key={p.id} 
        name={p.name} 
        description={p.description} 
        imageUrl={p.image} 
        price={p.price}
        onDelete={() => handleDelete(p.id)}
      />
      ))}
    </article>
    </main>

    {isModalOpen && (
    <div className="fixed inset-0 flex justify-center items-center bg-black/70 z-50">
      <div className="bg-fundo p-6 rounded-lg shadow-xl w-full max-w-md border border-roxo">
      <h2 className="text-2xl mb-4 font-bold text-texto">Novo Produto</h2>
      <form onSubmit={handleCreate} className="flex flex-col gap-3 text-left">
        
        <label className="text-texto">Nome do Produto</label>
        <input 
        type="text" required
        className="p-2 bg-roxo text-white border-none outline-none"
        value={newProduct.name}
        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
        />

        <label className="text-texto">Descrição</label>
        <textarea required
        className="p-2 bg-roxo text-white border-none outline-none resize-none"
        value={newProduct.description}
        onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
        />

        <label className="text-texto">URL da Imagem</label>
        <input type="url" required
        className="p-2 bg-roxo text-white border-none outline-none"
        value={newProduct.image}
        onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
        />

        <label className="text-texto">Preço</label>
        <input type="number" step="0.01" required
        className="p-2 bg-roxo text-white border-none outline-none"
        value={newProduct.price}
        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
        />

        <div className="flex justify-end gap-3 mt-4">
        <button 
          type="button" 
          onClick={() => setIsModalOpen(false)}
          className="bg-gray-500 hover:bg-gray-600 px-4 py-2 cursor-pointer"
        >
          Cancelar
        </button>
        <button 
          type="submit"
          className="bg-destaque hover:bg-orange-600 px-4 py-2 font-bold cursor-pointer"
        >
          Salvar
        </button>
        </div>
      </form>
      </div>
    </div>
    )}
  </div>
  )
}

export default Admin