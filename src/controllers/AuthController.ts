import { Request, Response } from 'express';
import { RegisterUserUseCase } from '../usecases/RegisterUserUseCase';
import { UserRepository } from '../repositories/UserRepository';

export class AuthController {
  async register(req: Request, res: Response) {
    const { name, email, password } = req.body;

    const userRepository = new UserRepository();
    const registerUserUseCase = new RegisterUserUseCase(userRepository);

    const user = await registerUserUseCase.execute({ name, email, password });

    return res.status(201).json(user);
  }
}
