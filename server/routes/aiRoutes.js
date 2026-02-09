import express from 'express';
import { auth } from '../middlewares/auth.js';
import { generateArticle } from '../controllers/aiControllers.js';

const aiRouter = express.Router();

aiRouter.post('/generatearticle', auth, generateArticle);

export default aiRouter;
