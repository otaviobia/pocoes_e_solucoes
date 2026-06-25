import Product from './models/Product.js';

const initialPotions = [
    {
        name: "🧪 Poção Blue Sky",
        description: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
        image: "https://i.ibb.co/ZzS7xb2/rsz-sky.png",
        price: "300 moedas",
    },
    {
        name: "🌸 Poção do Perfume Misterioso",
        description: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
        image: "https://i.ibb.co/pyhZJXf/rsz-lilas.png",
        price: "200 moedas",
    },
    {
        name: "🌲 Poção de Pinus",
        description: "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
        image: "https://i.ibb.co/DkzdL1q/rsz-pinus.png",
        price: "3000 moedas",
    },
    {
        name: "💀 Poção da Beleza Eterna",
        description: "Veneno que mata rápido.",
        image: "https://i.ibb.co/9p872NK/rsz-1beleza.png",
        price: "100 moedas",
    },
    {
        name: "🌈 Poção do Arco-íris",
        description: "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.",
        image: "https://i.ibb.co/PrC09MP/rsz-2unicornio.png",
        price: "120 moedas",
    },
    {
        name: "🔮 Caldeirão das Verdades Secretas",
        description: "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
        image: "https://i.ibb.co/s9Lyvj8/rsz-verdades.png",
        price: "150 moedas",
    }
];

export async function seedDatabase() {
    try {
        const count = await Product.count();
        if (count === 0) {
            await Product.bulkCreate(initialPotions);
            console.log("Banco carregado com exemplos.");
        }
    } catch (error) {
        console.error("Erro ao carregar exemplos:", error);
    }
}
