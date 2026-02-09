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
	isAdmin(): boolean;
	isCoordinator(): boolean;
	getInitials(): string;
};

export interface UserDTO {
	id: number;
	name: string;
	nickname?: string;
	nationality?: number;
	email: string;
	maritalStatus?: number;
	educationLevel?: number;
	race?: number;
	gender?: number;
	isPersonWithDisability?: boolean;
	disabilityType?: number;
	contactName?: string;
	contactPhone?: string;
	dietaryRestrictions?: string;
	medicalConditions?: string;
	address?: string;
	neighborhood?: string;
	city?: number;
	admissionDate?: string;
	acceptsEmailNotification?: boolean;
	acceptsWhatsappNotification?: boolean;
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
	role: number;
	initials: string;
};
