
interface IIOBaseValidationField {
    required?: boolean
}

interface IIOValidationFieldString extends IIOBaseValidationField {
    type: 'string'
    minLength?: number
    maxLength?: number
    pattern?: RegExp
}

type IIOValidationField = IIOValidationFieldString

export interface IIOValidationSchema {
    fields: Record<string, IIOValidationField>
}

export interface IIOValidationService {
    validate(schema: IIOValidationSchema, data: unknown): Promise<void>
}

export class IOValidationError extends Error {
    public errors: Record<string, string>

    constructor(errors: Record<string, string>) {
        super(`Validation failed: ${JSON.stringify(errors)}`)
        this.errors = errors
    }
}

