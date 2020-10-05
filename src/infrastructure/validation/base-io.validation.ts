import { IIOValidationSchema, IIOValidationService, IOValidationError } from "../../interfaces/validation";

export class BaseIOValidationService implements IIOValidationService {

    async validate(schema: IIOValidationSchema, data: unknown): Promise<void> {
        return new Promise((resolve, reject) => {

            if (typeof data !== 'object' || data === null) {
                return reject(new Error('Data must be a non-null object'));
            }

            const errors: Record<string, string> = {}

            for (const [fieldName, fieldSchema] of Object.entries(schema.fields)) {
                const value = (data as Record<string, unknown>)[fieldName];

                if (fieldSchema.required && (value === undefined || value === null)) {
                    errors[fieldName] = `Field "${fieldName}" is required`;
                    continue;
                }

                if (fieldSchema.type === 'string') {
                    if (value !== undefined && value !== null && typeof value !== 'string') {
                        errors[fieldName] = `Field "${fieldName}" must be a string`;
                        continue;
                    }

                    if (fieldSchema.minLength !== undefined && typeof value === 'string' && value.length < fieldSchema.minLength) {
                        errors[fieldName] = `Field "${fieldName}" must be at least ${fieldSchema.minLength} characters long`;
                        continue;
                    }

                    if (fieldSchema.maxLength !== undefined && typeof value === 'string' && value.length > fieldSchema.maxLength) {
                        errors[fieldName] = `Field "${fieldName}" must be at most ${fieldSchema.maxLength} characters long`;
                        continue;
                    }

                    if (fieldSchema.pattern !== undefined && typeof value === 'string' && !fieldSchema.pattern.test(value)) {
                        errors[fieldName] = `Field "${fieldName}" does not match the required pattern`;
                        continue;
                    }
                }
            }

            if (Object.keys(errors).length > 0) {
                reject(new IOValidationError(errors));
            }

            resolve();
        });
    }
}