import { Router } from 'express';
import { CreateUserController } from './controllers/user/CreateUserController';
import { AuthUserController } from './controllers/user/AuthUserController';
import { isAuthenticated } from './middlewares/isAuthenticated';
import { UpdateUserController } from './controllers/user/UpdateUserController';

const router = Router();

//rota user
router.post('/user', new CreateUserController().handle)
router.post('/session', new AuthUserController().handle)
router.put('/user/:id', isAuthenticated, new UpdateUserController().handle)

export { router }