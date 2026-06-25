import { FaCoins } from 'react-icons/fa'

function ProductCard ({ name, description, imageUrl, price }) 
{
    return (
        <div className="flex flex-col items-center justify-between gap-2 w-full bg-roxo p-2 text-center">
            <img className="aspect-square object-contain h-32" src={imageUrl} alt={`Imagem de ${name}`} />
            <p className="font-bold text-xl">{name}</p>
            <p>{description}</p>
            <p className="flex gap-2 items-center justify-center font-bold text-xl"><FaCoins/>{price}</p>
            <button className="bg-destaque p-2 hover:bg-destaque/80 cursor-pointer">Comprar</button>
        </div>
    );
}

export default ProductCard;