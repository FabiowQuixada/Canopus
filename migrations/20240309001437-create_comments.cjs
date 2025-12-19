module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('comments', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            text: {
                type: Sequelize.TEXT,
                allowNull: false
            },
            createdAt: {
                type: Sequelize.DATE,
            },
            updatedAt: {
                type: Sequelize.DATE,
            },
            taskId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'tasks',
                    key: 'id'
                }
            },
            authorId: {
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
        await queryInterface.dropTable('comments');
    }
};
