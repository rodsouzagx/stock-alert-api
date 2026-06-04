import { IUserRepository } from '../domain/IUserRepository';
import { prisma } from '../lib/prisma';

export class UserRepository implements IUserRepository {
  async findByEmail(email: string) {
    return prisma.user.findFirst({ where: { email } });
  }

  async create(data: { name: string; email: string; password: string }) {
    return prisma.user.create({ data });
  }
}
