import { IHttpController, IHttpRoute, IHttpResponse } from "../../interfaces/http";

export class BaseHttpController implements IHttpController {

    constructor(
    ) { }

    getRoutes(): IHttpRoute[] {
        return [
            { path: "/", method: "get", handler: this.index.bind(this) },

        ]
    }

    async index(): Promise<IHttpResponse> {

        return {
            type: 'render',
            status: 200,
            path: 'index'
        }
    }


}