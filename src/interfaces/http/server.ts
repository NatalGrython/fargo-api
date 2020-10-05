import { IHttpController } from "./controller";

export interface IServer {

    applyHttpController(controller: IHttpController): void;

    start(port: number, callback: () => void): void;
}