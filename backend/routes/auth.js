import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

const JWT_SECRET = 'hRE41hfkahd1@#SDsj31@#fajsoqJFOAfdao1fFDos'; 
// Senha: merigold123
const ADMIN_PASSWORD_HASH = '$2a$10$sNhBLmHF30Lw7DaIcTFHv.5fzOKbdBi/fjdwhm30uPN8IA5zDaoKS';

router.post('/login', async (req, res) => {
    try {
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ error: 'A senha é obrigatória.' });
        }

        const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);

        if (!isMatch) {
            return res.status(401).json({ error: 'Senha incorreta.' });
        }

        const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '2h' });

        return res.status(200).json({ token });
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao fazer login.', details: error.message });
    }
});

export { JWT_SECRET };
export default router;
