import { IUserRepository } from "../../../domain/user/user.repository";
import { IIOValidationService } from "../../../interfaces/validation";

import { loginSchema } from "../validation/login.schema";
import { registrationSchema } from "../validation/registration.schema";

export class AuthInteractor {
    constructor(
        private readonly validationService: IIOValidationService,
        private readonly userRepository: IUserRepository
    ) { }

    async register(data: unknown): Promise<void> {


        await this.validationService.validate(registrationSchema, data);


        const isExist = await this.userRepository.findByEmail((data as any).email);

        if (isExist) {
            throw new Error("User with this email already exists");
        }

        await this.userRepository.create(data as any);

    }

    async login(data: unknown): Promise<void> {

        await this.validationService.validate(loginSchema, data);

        const user = await this.userRepository.findByEmail((data as any).email);

        if (!user) {
            throw new Error("User not found");
        }

        if (user.password !== (data as any).password) {
            throw new Error("Invalid password");
        }

    }
}
