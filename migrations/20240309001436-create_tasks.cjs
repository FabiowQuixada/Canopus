module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('tasks', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            title: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            description: {
                type: Sequelize.TEXT,
                allowNull: false
            },
            status: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            priority: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            dueDate: {
                type: Sequelize.DATE,
                allowNull: false
            },
            createdAt: {
                type: Sequelize.DATE,
            },
            updatedAt: {
                type: Sequelize.DATE,
            },
            creatorId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            assigneeId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            reviewerId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            departmentId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'departments',
                    key: 'id'
                }
            },
            subDepartmentId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'departments',
                    key: 'id'
                }
            }
        });
    },
    async down (queryInterface) {
        await queryInterface.dropTable('tasks');
    }
};

