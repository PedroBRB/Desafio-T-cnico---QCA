import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsValidSku(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isValidSku',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string') return false;

          // SKU deve ter entre 3 e 50 caracteres, apenas letras, números e hífen
          const skuRegex = /^[A-Z0-9-]{3,50}$/;
          return skuRegex.test(value.toUpperCase());
        },
        defaultMessage(args: ValidationArguments) {
          return 'SKU deve conter apenas letras maiúsculas, números e hífen, com 3-50 caracteres';
        },
      },
    });
  };
}
