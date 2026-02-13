import { FieldDescriptor } from '@/lib/form-utils';

export interface BaseDTO {
	[key: string]: FieldDescriptor<unknown> | string | undefined;
	id: FieldDescriptor<number>;
	__model__: string;
}
