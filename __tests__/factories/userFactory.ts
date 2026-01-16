import type { UserDTO } from '@/types/user';

export const createUser = (overrides?: Partial<UserDTO>): UserDTO => ({
    id: 1,
    name: 'João Silva',
    email: 'joao.silva@example.com',
    avatar: null,
    cpf: '123.456.789-00',
    cellphone: '(11) 98765-4321',
    birthday: '1990-01-01',
    isEnabled: true,
    isCoordinator: false,
    initials: 'JS',
    ...overrides,
});

export const createDisabledUser = (overrides?: Partial<UserDTO>): UserDTO =>
    createUser({ isEnabled: false, ...overrides });

export const createCoordinatorUser = (overrides?: Partial<UserDTO>): UserDTO =>
    createUser({ isCoordinator: true, ...overrides });

export const createUserWithAvatar = (overrides?: Partial<UserDTO>): UserDTO =>
    createUser({ avatar: 'https://example.com/avatar.jpg', ...overrides });