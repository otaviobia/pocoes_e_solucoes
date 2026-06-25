import { FaCoins, FaTrash } from 'react-icons/fa'

function AdminProductCard({ name, description, imageUrl, price, onDelete }) {
    return (
        <div className="flex flex-col items-center justify-between gap-2 w-full bg-roxo p-2 text-center border border-roxo rounded">
            <img className="aspect-square object-contain h-32" src={imageUrl} alt={`Imagem de ${name}`} />
            <p className="font-bold text-xl">{name}</p>
            <p className="text-sm">{description}</p>
            <p className="flex gap-2 items-center justify-center font-bold text-xl">
                <FaCoins /> {price}
            </p>
            
            <button 
                onClick={onDelete}
                className="flex items-center justify-center gap-2 w-full bg-red-600 p-2 hover:bg-red-700 cursor-pointer font-bold text-white transition-colors mt-auto"
            >
                <FaTrash /> Excluir
            </button>
        </div>
    );
}

export default AdminProductCard;