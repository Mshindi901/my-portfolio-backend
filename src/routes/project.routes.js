import express from 'express';
import {
    add_project,
    get_projects,
    update_project,
    delete_project
} from '../controllers/project.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.post('/project', authenticate, add_project);
router.get('/project', get_projects);
router.put('/project/:id', authenticate, update_project);
router.delete('/project/:id', authenticate, delete_project);

export default router;