import ProductCard from './components/ProductCard'
import './App.css'
import { useEffect, useState } from 'react'
import ImageCard from './components/ImageCard';

const history = [
  {
    id: 1,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Curiosity_Shop_drawing.jpg/960px-Curiosity_Shop_drawing.jpg",
    name: "1867",
    description: "Fundação da Loja"
  },
  {
    id: 2,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Great_fire%2C_Seattle%2C_June_6%2C_1889_%28MOHAI_1514%29.jpg/960px-Great_fire%2C_Seattle%2C_June_6%2C_1889_%28MOHAI_1514%29.jpg",
    name: "1889",
    description: "Grande Incêndio"
  },
  { 
    id: 3,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Old_Yale_Lock_Shop%2C_Newport%2C_New_York.jpg/960px-Old_Yale_Lock_Shop%2C_Newport%2C_New_York.jpg",
    name: "1927",
    description: "Reinauguração"
  },
]

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(`http://localhost:3000/products`);
      const data = await response.json(); 
      setProducts(data);
    };
    
    getData();
  }, []);

  return (
    <div className="w-full flex flex-col items-center text-center">
      <header className='flex w-full justify-end p-2'><a className='hover:underline' href="/admin/">Administração</a></header>
      <main className='flex flex-col justify-center items-center w-full max-w-full lg:max-w-3/5 m-3 p-3 gap-3'>
        <h1 className='text-6xl lg:text-8xl p-2 w-full font-oldlondon'>Poções e Soluções</h1>
        <p className='text-justify'>A <strong>Poções e Soluções</strong> é uma loja especializada em poções, elixires e ingredientes mágicos, fundada pela alquimista Annabelle Merigold no Beco da Última Saída. Agora também online, oferecemos produtos preparados com qualidade e tradição para levar praticidade e um toque de magia até você.</p>
        <h2 className='text-4xl p-2 w-full'>Nossa História</h2>
        <article className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-3'>
          {history.map((h) => (
            <ImageCard key={h.id} name={h.name} image={h.image} description={h.description}/>
          ))}
        </article>
        <h2 className='text-4xl p-2 w-full'>Produtos disponíveis</h2>
        <article className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
          {products?.map((p) => (
            <ProductCard key={p.id} name={p.name} description={p.description} imageUrl={p.image} price={p.price}/>
          ))}
        </article>
      </main>
      <footer className='py-8 w-full'>
          <p>Copyright &copy; 2026 - Annabelle Merigold</p>
          <p>Contato: <a className='hover:underline' href='tel:+5511990001867'>(11) 99000-1867</a> </p>
      </footer>
    </div>
  )
}

export default App
