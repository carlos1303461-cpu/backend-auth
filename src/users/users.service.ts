import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { User } from './model/user.model';

@Injectable()
export class UsersService {
  private users: User[] = [];

  constructor() {
    // Como `createUser` es async, es necesario usar `await` dentro de una función async.
    this.initializeUsers();
  }

  // Función asíncrona para inicializar usuarios al inicio
  private async initializeUsers() {
    await this.createUser('admin', 'password');
  }

  // ✅ Eliminar `async` porque no se usa `await` dentro de esta función.
  findByUsername(username: string): User | undefined {
    return this.users.find((user) => user.username === username);
  }

  // ✅ Mantener `async` porque usa `await` para `bcrypt.hash`
  async createUser(username: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: this.users.length + 1,
      username,
      password: hashedPassword,
    };
    this.users.push(newUser);
    return newUser;
  }
}
