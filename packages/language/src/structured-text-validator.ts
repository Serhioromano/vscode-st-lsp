import type { ValidationAcceptor, ValidationChecks } from 'langium';
import type { StructuredTextAstType, Person } from './generated/ast.js';
import type { StructuredTextServices } from './structured-text-module.js';

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: StructuredTextServices) {
    const registry = services.validation.ValidationRegistry;
    const validator = services.validation.StructuredTextValidator;
    const checks: ValidationChecks<StructuredTextAstType> = {
        Person: validator.checkPersonStartsWithCapital
    };
    registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class StructuredTextValidator {

    checkPersonStartsWithCapital(person: Person, accept: ValidationAcceptor): void {
        if (person.name) {
            const firstChar = person.name.substring(0, 1);
            if (firstChar.toUpperCase() !== firstChar) {
                accept('warning', 'Person name should start with a capital.', { node: person, property: 'name' });
            }
        }
    }

}
