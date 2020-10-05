import { AuthInteractor } from "./application/auth/interactor";
import { IUserRepository } from "./domain/user/user.repository";
import { BaseIOValidationService } from "./infrastructure/validation/base-io.validation";
import { IConfig } from "./interfaces/config/interface";
import { IServer } from "./interfaces/http";

import { AuthHttpController } from "./presentation/auth/controller";
import { BaseHttpController } from "./presentation/base/controller";



export const createApplication = async (server: IServer, ioValidationService: BaseIOValidationService, userRepository: IUserRepository, config: IConfig) => {

    const authInteractor = new AuthInteractor(ioValidationService, userRepository);
    const authHttpController = new AuthHttpController(authInteractor);
    const baseHttpController = new BaseHttpController();

    server.applyHttpController(baseHttpController);
    server.applyHttpController(authHttpController);

    const port = config.getPort();

    server.start(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}


