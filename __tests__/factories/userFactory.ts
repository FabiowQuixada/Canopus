import type { UserDTO } from '@/types/user';
import { USER } from '@/lib/constants';

export const createUser = (overrides?: Partial<UserDTO>): UserDTO => ({
	__model__: 'User',
	id: { value: 1, required: true, type: 'number' },
	name: { value: 'João Silva', required: true, type: 'string' },
	nickname: { value: 'Joãozinho Silva', required: false, type: 'string' },
	email: { value: 'joao.silva@example.com', required: true, type: 'string' },
	cpf: { value: '123.456.789-00', required: true, type: 'string' },
	city: { value: 1, required: true, type: 'number' },
	cellphone: { value: '(11) 98765-4321', required: true, type: 'string' },
	homePhone: { value: '(11) 3333-4444', required: false, type: 'string' },
	birthday: { value: '1990-01-01', required: true, type: 'string' },
	isEnabled: { value: true, required: true, type: 'boolean' },
	race: { value: USER.RACE.PARDA.value, required: true, type: 'number' },
	maritalStatus: { value: USER.MARITAL_STATUS.SOLTEIRO.value, required: true, type: 'number' },
	educationLevel: { value: USER.EDUCATION_LEVEL.ES_COMPLETO.value, required: true, type: 'number' },
	disabilityType: { value: null, required: false, type: 'number' },
	nationality: { value: 'Brasileira', required: true, type: 'number' },
	isPersonWithDisability: { value: false, required: true, type: 'boolean' },
	contactName: { value: 'Maria Silva', required: false, type: 'string' },
	contactPhone: { value: '(11) 91234-5678', required: false, type: 'string' },
	medicalConditions: { value: 'None', required: false, type: 'string' },
	dietaryRestrictions: { value: 'None', required: false, type: 'string' },
	isSuperAdmin: { value: false, required: true, type: 'boolean' },
	isAdmin: { value: false, required: true, type: 'boolean' },
	isCoordinator: { value: false, required: true, type: 'boolean' },
	role: { value: 1, required: true, type: 'number' },
	departmentId: { value: 1, required: true, type: 'number' },
	initials: { value: 'JS', required: true, type: 'string' },
	...overrides,
});

export const createDisabledUser = (overrides?: Partial<UserDTO>): UserDTO =>
	createUser({ isEnabled: { value: false, required: true, type: 'boolean' }, ...overrides });

export const createCoordinatorUser = (overrides?: Partial<UserDTO>): UserDTO =>
	createUser({ isCoordinator: { value: true, required: true, type: 'boolean' }, ...overrides });

export const createUserWithAvatar = (overrides?: Partial<UserDTO>): UserDTO =>
	createUser({ avatar: { value: 'https://example.com/avatar.jpg', required: false, type: 'string' }, ...overrides });
