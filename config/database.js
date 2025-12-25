import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
	dotenv.config({ path: envLocalPath });
} else {
	dotenv.config();
}

const config = {
	development: {
		username: process.env.DB_USERNAME || process.env.DB_USER || 'root',
		password: process.env.DB_PASSWORD ?? null,
		database: process.env.DB_NAME || 'canopus_dev',
		host: process.env.DB_HOST || '127.0.0.1',
		port: Number(process.env.DB_PORT) || 3306,
		dialect: 'mysql'
	},
	test: {
		username: process.env.DB_USERNAME || process.env.DB_USER || 'root',
		password: process.env.DB_PASSWORD ?? null,
		database: process.env.DB_NAME || 'canopus_test',
		host: process.env.DB_HOST || '127.0.0.1',
		port: Number(process.env.DB_PORT) || 3306,
		dialect: 'mysql'
	},
	production: {
		username: process.env.DB_USERNAME || process.env.DB_USER,
		password: process.env.DB_PASSWORD,
		database: process.env.DB_NAME,
		host: process.env.DB_HOST,
		port: Number(process.env.DB_PORT) || 3306,
		dialect: 'mysql',
		dialectOptions: {
			ssl: {
				require: true,
				rejectUnauthorized: false
			}
		},
		pool: {
			max: 5,
			min: 0,
			acquire: 30000,
			idle: 10000
		}
	}
};

export default config;
