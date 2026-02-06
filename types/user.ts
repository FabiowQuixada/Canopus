// TODO: convert sequelize model files to typescript and then move this definition to it;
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
	isCoordinator(): boolean;
	getInitials(): string;
};

export interface UserDTO {
	id: number;
	name: string;
	nickname?: string;
	email: string;
	avatar?: string | null;
	cpf: string;
	cellphone: string;
	homephone?: string;
	birthday: string;
	isEnabled: boolean;
	profession?: string;
	isSuperAdmin: boolean;
	isAdmin: boolean;
	isCoordinator: boolean;
	initials: string;
};
