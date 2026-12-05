import express from 'express';
import {
    sign_up,
    sign_in
} from '../controllers/user.controller.js';

const router = express.Router();

router.post('/auth/signup', sign_up);
router.post('/auth/signin', sign_in);

export default router;