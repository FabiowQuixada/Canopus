module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('action_logs', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            action: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            model: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            modelID: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            values: {
                type: Sequelize.JSON,
                allowNull: false
            },
            createdAt: {
                type: Sequelize.DATE,
            },
            updatedAt: {
                type: Sequelize.DATE,
            },
            userId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            }
        });
    },
    async down (queryInterface) {
        await queryInterface.dropTable('action_logs');
    }
};
