import express from 'express';
import {loginUser, registerUser, adminLogin} from '../controllers/userController.js';   

const userrRouter = express.Router();

userrRouter.post('/register', registerUser);
userrRouter.post('/login', loginUser);
userrRouter.post('/admin', adminLogin);

export default userrRouter;