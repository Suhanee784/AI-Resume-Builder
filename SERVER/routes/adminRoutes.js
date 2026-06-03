import express from 'express';
import { getAllUsers } from '../controllers/adminController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';




const  router = express.Router();
router.route("/users").get(authMiddleware, adminMiddleware, getAllUsers);



export default router;
 