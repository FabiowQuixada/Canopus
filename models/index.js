import fs from 'fs';
import path from 'path';
import process from 'process';
import { Sequelize } from 'sequelize';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import dbConfig from '../config/database.js';

// TODO Understand this File

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basename = path.basename(__filename);
const requireModule = createRequire(import.meta.url);
const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];
const db = {};

let sequelize;
// TODO Remove SQLite support Support sqlite config which doesn't define database/username/password
if (config.dialect === 'sqlite') {
	sequelize = new Sequelize({
		...config
	});
} else if (config.use_env_variable) {
	sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
	sequelize = new Sequelize(config.database, config.username, config.password, config);
}

const modelFiles = fs
	.readdirSync(__dirname)
	.filter(file => {
		return (
			file.indexOf('.') !== 0 &&
			file !== basename &&
			file.slice(-3) === '.js' &&
			file.indexOf('.test.js') === -1
		);
	});

for (const file of modelFiles) {
	const modulePath = path.join(__dirname, file);
	const modelModule = requireModule(modulePath);
	const modelFactory = modelModule.default ?? modelModule;
	const model = modelFactory(sequelize, Sequelize.DataTypes);
	db[model.name] = model;
}

Object.keys(db).forEach(modelName => {
	if (db[modelName].associate) {
		db[modelName].associate(db);
	}
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
