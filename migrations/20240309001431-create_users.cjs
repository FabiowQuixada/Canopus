module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('users', {
            id: {
                autoIncrement: true,
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            name: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            nickname: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            email: {
                type: Sequelize.STRING(255),
                allowNull: false,
                unique: 'users_email_unique'
            },
            password: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            isEnabled: {
                type: Sequelize.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            cpf: {
                type: Sequelize.STRING(255),
                allowNull: false,
                unique: 'users_cpf_unique'
            },
            resetPasswordToken: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            resetPasswordTokenExpDate: {
                type: Sequelize.DATE,
                allowNull: true
            },
            cellphone: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            homephone: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            birthday: {
                type: Sequelize.DATE,
                allowNull: false
            },
            nationality: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            maritalStatus: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            role: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            profession: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            address: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            city: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            neighborhood: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            educationLevel: {
                type: Sequelize.INTEGER,
                allowNull: false
            },
            race: {
                type: Sequelize.INTEGER,
                allowNull: true
            },
            sexualOrientation: {
                type: Sequelize.INTEGER,
                allowNull: true
            },
            gender: {
                type: Sequelize.INTEGER,
                allowNull: true
            },
            isPersonWithDisability: {
                type: Sequelize.BOOLEAN,
                allowNull: false
            },
            disabilityType: {
                type: Sequelize.INTEGER,
                allowNull: true
            },
            contactName: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            contactPhone: {
                type: Sequelize.STRING(255),
                allowNull: true
            },
            dietaryRestrictions: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            medicalConditions: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            admissionDate: {
                type: Sequelize.DATE,
                allowNull: true
            },
            acceptsWhatsappNotification: {
                type: Sequelize.BOOLEAN,
                allowNull: true
            },
            acceptsEmailNotification: {
                type: Sequelize.BOOLEAN,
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
        await queryInterface.dropTable('users');
    }
};
