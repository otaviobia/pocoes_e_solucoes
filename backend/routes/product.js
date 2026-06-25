import express from 'express';
import Product from '../models/Product.js';
import { authorizeAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Cria produto - POST /products - Restrita
router.post('/products', authorizeAdmin, async (req, res) => {
    try {
        const { name, description, image, price } = req.body;
        
        const newProduct = await Product.create({
            name,
            description,
            image,
            price
        });

        return res.status(201).json(newProduct);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao criar o produto.', details: error.message });
    }
});

// Recupera todos os produtos - GET /products - Pública
router.get('/products', async (req, res) => {
    try {
        const products = await Product.findAll();
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar produtos.', details: error.message });
    }
});

// Deleta produto por id - DELETE /products/:id - Restrita
router.delete('/products/:id', authorizeAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedRows = await Product.destroy({
            where: { id: id }
        });

        // Se deletedRows for 0, significa que nenhum produto tinha esse ID
        if (deletedRows === 0) {
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }

        // Retorna status 204 (No Content) indicando sucesso sem corpo de resposta
        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao deletar o produto.', details: error.message });
    }
});

export default router;
