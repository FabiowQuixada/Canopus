/**
 * TODO: This is commented out because SQLite doesn't support some commands;
 */

module.exports = {
	async up(_queryInterface) {
		// // Drop existing FKs (MySQL default names seen in previous errors)
		// await queryInterface.sequelize.query('ALTER TABLE departments DROP FOREIGN KEY departments_ibfk_1');
		// await queryInterface.sequelize.query('ALTER TABLE departments DROP FOREIGN KEY departments_ibfk_2');

		// // Re-add with cascading deletes/updates
		// await queryInterface.sequelize.query(
		// 	'ALTER TABLE departments ADD CONSTRAINT departments_parentDepartment_fk FOREIGN KEY (parentDepartmentId) REFERENCES departments(id) ON DELETE CASCADE ON UPDATE CASCADE'
		// );
		// await queryInterface.sequelize.query(
		// 	'ALTER TABLE departments ADD CONSTRAINT departments_department_fk FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE CASCADE ON UPDATE CASCADE'
		// );
	},

	async down(_queryInterface) {
		// Drop custom FKs
		// await queryInterface.sequelize.query('ALTER TABLE departments DROP FOREIGN KEY departments_parentDepartment_fk');
		// await queryInterface.sequelize.query('ALTER TABLE departments DROP FOREIGN KEY departments_department_fk');

		// // Restore original non-cascading FKs
		// await queryInterface.sequelize.query(
		// 	'ALTER TABLE departments ADD CONSTRAINT departments_ibfk_1 FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE'
		// );
		// await queryInterface.sequelize.query(
		// 	'ALTER TABLE departments ADD CONSTRAINT departments_ibfk_2 FOREIGN KEY (parentDepartmentId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE'
		// );
	}
};
