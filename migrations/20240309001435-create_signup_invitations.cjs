module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('signup_invitations', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            email: {
                type: Sequelize.STRING(255),
                allowNull: false,
                unique: 'signup_invitations_email_unique'
            },
            role: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            wasTokenUsed: {
                type: Sequelize.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            },
            token: {
                type: Sequelize.STRING(255),
                allowNull: false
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
            subDepartmentId: {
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
        await queryInterface.dropTable('signup_invitations');
    }
};

