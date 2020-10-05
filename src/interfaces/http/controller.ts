

export interface IHttpRequest {
    body: unknown;
    query: Record<string, string>;
    params: Record<string, string>;
    headers: Record<string, string>;
}

interface IBaseHttpResponse {
    status: number;
}

interface IHttpResponseJson extends IBaseHttpResponse {
    type: 'json'
    json: unknown;
}

interface IHttpResponseText extends IBaseHttpResponse {
    type: 'text'
    text: string;
}

interface IHttpResponseRender extends IBaseHttpResponse {
    type: 'render'
    path: string;
}

export type IHttpResponse = IHttpResponseJson | IHttpResponseText | IHttpResponseRender

export interface IHttpRoute {
    path: string;
    method: 'get' | 'post' | 'put' | 'delete';
    handler: (req: IHttpRequest) => Promise<IHttpResponse>;
}

export type IHttpController = {
    getRoutes(): IHttpRoute[];
};

export class HttpError extends Error {
    public response: IHttpResponse;

    constructor(response: IHttpResponse, message?: string) {
        super(message);
        this.response = response;
    }
}