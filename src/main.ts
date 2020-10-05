import { createApplication } from './app'
import { EnvConfig } from './infrastructure/env/config';
import { ExpressServer } from './infrastructure/http/express';
import { MemoryUserRepository } from './infrastructure/repository/memory/user';
import { BaseIOValidationService } from './infrastructure/validation/base-io.validation';


const server = new ExpressServer();
const ioValidationService = new BaseIOValidationService();
const userRepository = new MemoryUserRepository(); // Assuming you have a MemoryUserRepository implementation

const config = new EnvConfig(); // Assuming you have an EnvConfig implementation that implements IConfig

createApplication(server, ioValidationService, userRepository, config);