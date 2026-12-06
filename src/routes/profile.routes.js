import express from 'express';
import {
    add_profile,
    get_profile,
    get_public_profile,
    toggle_profile_status,
    update_profile,
    delete_profile
} from '../controllers/profile.controller.js';
import {authenticate} from '../middleware/auth.js';

const router = express.Router();

router.post('/profile', authenticate, add_profile);
router.get('/profile/public', get_public_profile);
router.get('/profile', authenticate, get_profile);
router.put('/profile/status/:id', authenticate, toggle_profile_status);
router.put('/profile/:id', authenticate, update_profile);
router.delete('/profile/:id', authenticate, delete_profile);

export default router;