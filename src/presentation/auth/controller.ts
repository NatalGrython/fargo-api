import { AuthInteractor } from "../../application/auth/interactor";
import { IHttpController, IHttpRoute, IHttpRequest, IHttpResponse } from "../../interfaces/http";

export class AuthHttpController implements IHttpController {

    constructor(
        private readonly authInteractor: AuthInteractor,
    ) { }

    getRoutes(): IHttpRoute[] {
        return [
            { path: "/api/register", method: "post", handler: this.register.bind(this) },
            { path: "/api/login", method: "post", handler: this.login.bind(this) },
            { path: "/api/logout", method: "post", handler: this.logout.bind(this) }
        ]
    }

    async register(request: IHttpRequest): Promise<IHttpResponse> {
        await this.authInteractor.register(request.body);

        return {
            type: 'json',
            status: 201,
            json: { message: "User registered successfully" }
        }
    }

    async login(request: IHttpRequest): Promise<IHttpResponse> {

        await this.authInteractor.login(request.body);

        return {
            status: 200,
            type: 'json',
            json: { message: "User logged in successfully" }
        }
    }

    async logout(request: IHttpRequest): Promise<IHttpResponse> {
        // Implementation for logout logic
        return {
            status: 200,
            type: 'json',
            json: { message: "User logged out successfully" }
        }
    }
}