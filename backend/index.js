import express from 'express';
import sequelize from './database.js';
import productRoutes from './routes/product.js';
import authRoutes from './routes/auth.js';
import cors from 'cors';
import { seedDatabase } from './seed.js';

const app = express();

app.use(cors()); 
app.use(express.json());

app.use(authRoutes);
app.use(productRoutes);

const PORT = 3000;

sequelize.sync({ force: true }).then(async () => {
    console.log("Conectado ao banco.");
    await seedDatabase();

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
});
