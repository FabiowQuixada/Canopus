module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('time_offs', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            start: {
                type: Sequelize.DATE,
                allowNull: false
            },
            end: {
                type: Sequelize.DATE,
                allowNull: true
            },
            reason: {
                type: Sequelize.INTEGER,
                allowNull: true
            },
            description: {
                type: Sequelize.TEXT,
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
            creatorId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            subjectId: {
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
        await queryInterface.dropTable('time_offs');
    }
};

