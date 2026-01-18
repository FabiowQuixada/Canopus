import path from 'path';
import type { Sequelize } from 'sequelize-typescript';

let sequelizeInstance: Sequelize | null = null;

// Lazy initialize Sequelize instance with dynamic import
export async function getSequelize() {
	if (!sequelizeInstance) {
		const { Sequelize } = await import('sequelize-typescript');
		const { User } = await import('../models/user.model');

		sequelizeInstance = new Sequelize({
			dialect: 'sqlite',
			storage: process.env.DB_STORAGE || path.join(process.cwd(), 'canopus_dev.db'),
			logging: process.env.NODE_ENV === 'development' ? console.log : false,
			models: [User],
		});
	}

	return sequelizeInstance;
}

export async function getModel(modelName: string) {
	const sequelize = await getSequelize();

	return sequelize.models[modelName];
}

export default getSequelize;
