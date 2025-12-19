module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('departments', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            type: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            name: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            description: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            whatsAppGroupId: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            createdAt: {
                type: Sequelize.DATE,
            },
            updatedAt: {
                type: Sequelize.DATE,
            },
            departmentId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'departments',
                    key: 'id'
                }
            },
            parentDepartmentId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'departments',
                    key: 'id'
                }
            }
        });
    },
    async down (queryInterface) {
        await queryInterface.dropTable('departments');
    }
};
