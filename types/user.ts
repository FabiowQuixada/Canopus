import { FieldDescriptor } from '@/lib/form-utils';
import { BaseDTO } from './base-dto';

export interface User {
	id: number;
	name: string;
	nickname?: string;
	email: string;
	avatar?: string | null;
	cpf: string;
	cellphone: string;
	homephone?: string;
	birthday: Date;
	isEnabled: boolean;

	// Methods
	isAdmin(): boolean;
	isCoordinator(): boolean;
	getInitials(): string;
};

export interface UserDTO extends BaseDTO {
	name: FieldDescriptor<string>;
	nickname?: FieldDescriptor<string>;
	nationality?: FieldDescriptor<number>;
	email: FieldDescriptor<string>;
	maritalStatus?: FieldDescriptor<number>;
	educationLevel?: FieldDescriptor<number>;
	race?: FieldDescriptor<number>;
	gender?: FieldDescriptor<number>;
	isPersonWithDisability?: FieldDescriptor<boolean>;
	disabilityType?: FieldDescriptor<number>;
	contactName?: FieldDescriptor<string>;
	contactPhone?: FieldDescriptor<string>;
	dietaryRestrictions?: FieldDescriptor<string>;
	medicalConditions?: FieldDescriptor<string>;
	address?: FieldDescriptor<string>;
	neighborhood?: FieldDescriptor<string>;
	city?: FieldDescriptor<number>;
	admissionDate?: FieldDescriptor<string>;
	acceptsEmailNotification?: FieldDescriptor<boolean>;
	acceptsWhatsappNotification?: FieldDescriptor<boolean>;
	avatar?: FieldDescriptor<string | null>;
	cpf: FieldDescriptor<string>;
	cellphone: FieldDescriptor<string>;
	homephone?: FieldDescriptor<string>;
	birthday: FieldDescriptor<string>;
	isEnabled: FieldDescriptor<boolean>;
	profession?: FieldDescriptor<string>;
	isSuperAdmin: FieldDescriptor<boolean>;
	isAdmin: FieldDescriptor<boolean>;
	isCoordinator: FieldDescriptor<boolean>;
	role: FieldDescriptor<number>;
	departmentId: FieldDescriptor<number>;
	initials: FieldDescriptor<string>;
};
