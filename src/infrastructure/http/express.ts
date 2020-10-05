import express from "express";
import { IServer, IHttpController, IHttpResponse, HttpError } from "../../interfaces/http";


export class ExpressServer implements IServer {

    private app: express.Application;

    constructor() {

        this.app = express();

        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.set('view engine', 'ejs');
        this.app.set('views', 'src/presentation/views');
        this.app.use('/public', express.static('src/presentation/public'));
    }

    private handlerResponse(res: express.Response, response: IHttpResponse): void {
        switch (response.type) {
            case 'json':
                res.status(response.status).json(response.json);
                break;
            case 'text':
                res.status(response.status).send(response.text);
                break;
            case 'render':
                res.status(response.status).render(response.path);
                break;
        }
    }

    applyHttpController(controller: IHttpController): void {
        const routes = controller.getRoutes();

        routes.forEach(route => {

            this.app[route.method](route.path, async (req, res) => {
                try {
                    const response = await route.handler({
                        body: req.body,
                        query: req.query as Record<string, string>,
                        params: req.params as Record<string, string>,
                        headers: req.headers as Record<string, string>
                    });

                    this.handlerResponse(res, response);

                } catch (error) {

                    if (error instanceof HttpError) {
                        this.handlerResponse(res, error.response);
                    } else {
                        this.handlerResponse(res, { type: 'json', status: 500, json: { error: 'Unexpected error occurred', errorMessage: (error as Error).message } });
                    }
                }
            });
        })
    }

    start(port: number, callback: () => void): void {
        this.app.listen(port, callback);
    }

}


