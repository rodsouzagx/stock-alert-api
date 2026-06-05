import bcrypt from 'bcrypt';
import { IUserRepository } from '../domain/IUserRepository';

export class LoginUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: { email: string; password: string }) {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password);
  }
}
