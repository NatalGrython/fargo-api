import { IIOValidationSchema } from "../../../shared/services/io.validation/interface";

export const registrationSchema: IIOValidationSchema = {
    fields: {
        name: {
            type: 'string',
            required: true,
            minLength: 2,
            maxLength: 50,
        },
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
        confirmPassword: {
            type: 'string',
            required: true,
            minLength: 8,
        },
    },
}