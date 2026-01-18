import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
	dotenv.config({ path: envLocalPath });
} else {
	dotenv.config();
}

const useLocalDatabase = process.env.USE_LOCAL_DATABASE === 'true';

let username = process.env.DB_USERNAME || process.env.DB_USER;
let password = process.env.DB_PASSWORD;
let database = process.env.DB_NAME;
let host     = process.env.DB_HOST;
let port     = Number(process.env.DB_PORT) || 3306;

if (useLocalDatabase) {
	username = process.env.LOCAL_DB_USERNAME;
	password = process.env.LOCAL_DB_PASSWORD;
	database = process.env.LOCAL_DB_NAME;
	host     = process.env.LOCAL_DB_HOST;
	port     = Number(process.env.LOCAL_DB_PORT) || 3306;
}

const config = {
	development: {
		// username,
		// password,
		// database: database + '_dev',
		// host,
		// port,
		dialect: 'sqlite',
		storage: './canopus_dev.db'
	},
	test: {
		username,
		password,
		database: database + '_stg',
		host,
		port,
		dialect: 'mysql'
	},
	production: {
		username,
		password,
		database: database + '_prod',
		host,
		port,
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
