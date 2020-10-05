import { User } from "../../../domain/user/user.entity";
import { IUserRepository } from "../../../domain/user/user.repository";

export class MemoryUserRepository implements IUserRepository {

    private users: User[] = [];

    async create(user: User): Promise<User> {
        this.users.push(user);
        return user;
    }

    async findById(id: string): Promise<User | null> {
        const user = this.users.find(u => u.id === id);
        return user || null;
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = this.users.find(u => u.email === email);
        return user || null;
    }

    async update(user: User): Promise<User> {
        const index = this.users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            this.users[index] = user;
            return user;
        }
        throw new Error('User not found');
    }

    async delete(id: string): Promise<void> {
        const index = this.users.findIndex(u => u.id === id);
        if (index !== -1) {
            this.users.splice(index, 1);
        } else {
            throw new Error('User not found');
        }
    }
}