import { IIOValidationSchema } from "../../../shared/services/io.validation/interface";

export const loginSchema: IIOValidationSchema = {
    fields: {
        email: {
            type: 'string',
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        },
        password: {
            type: 'string',
            required: true,
            minLength: 8,
        },
    },
}