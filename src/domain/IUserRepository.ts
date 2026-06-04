export interface IUserRepository {
  findByEmail(email: string): Promise<any | null>;
  create(data: { name: string; email: string; password: string }): Promise<any>;
}
