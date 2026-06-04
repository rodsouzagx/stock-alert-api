import { IUserRepository } from '../domain/IUserRepository';
import bcrypt from 'bcrypt';

export class RegisterUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: { name: string; email: string; password: string }) {
    const userExists = await this.userRepository.findByEmail(data.email);

    if (userExists) {
      throw new Error('Email already exist');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });

    return user;
  }
}
