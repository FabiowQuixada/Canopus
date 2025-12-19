const dayjs = require('dayjs');

module.exports = {
    async up (queryInterface, Sequelize) {
        const { generate: generateCpf } = await import('gerador-validador-cpf');
        const { USER }             = await import('../lib/constants.js');
        
        const gruDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "GRU"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        const gtarDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "GTAR"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        const cliUrDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "Clima de Urgência"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        const presidencyDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "Presidência"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        const users = [{
            name         : process.env.DEV_NAME,
            email        : process.env.DEV_EMAIL,
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.SUPER_ADMIN.value,
            departmentId : gruDepartment.id,
        }, {
            name         : 'Victor Conde',
            email        : 'victor@gmail.com',
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.COORDINATOR.value,
            departmentId : gruDepartment.id,
        }, {
            name         : 'Carlos Tavares',
            email        : 'carlos@gmail.com',
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.PRESIDENT.value,
            departmentId : presidencyDepartment.id,
        }, {
            name         : 'Alice Frota',
            email        : 'alice@gmail.com',
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.COORDINATOR.value,
            departmentId : gtarDepartment.id,
        }, {
            name         : 'Sarah Lima',
            email        : 'sarah@gmail.com',
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.COORDINATOR.value,
            departmentId : cliUrDepartment.id,
        }, {
            name         : 'João Voluntário',
            email        : 'joao@gmail.com',
            cpf          : generateCpf({ format: true }),
            role         : USER.ROLE.VOLUNTEER.value,
        }];

        await queryInterface.bulkInsert('users', users.map(user => ({
            name                   : user.name,
            email                  : user.email,
            password               : '$2b$10$kqCZj4LHefngCX5PWIKey.hUO94kIcLrRkPWCm2dtzFkRubtJBzfq',
            cpf                    : user.cpf,
            cellphone              : '(85) 9 9999-0000',
            birthday               : dayjs('2004-12-25').toDate(),
            nationality            : USER.NATIONALITY.BRASILEIRO.value,
            maritalStatus          : USER.MARITAL_STATUS.SOLTEIRO.value,
            role                   : user.role || USER.ROLE.COORDINATOR.value,
            profession             : 'Ativista',
            address                : 'Meu Endereço',
            city                   : USER.CITIES.FORTALEZA.value,
            neighborhood           : 'Meu Bairro',
            educationLevel         : USER.EDUCATION_LEVEL.ES_COMPLETO.value,
            race                   : USER.RACE.BRANCA.value,
            sexualOrientation      : USER.SEXUAL_ORIENTATION.HETEROSSEXUAL.value,
            gender                 : USER.GENDER.HOMEM_CIS.value,
            isPersonWithDisability : false,
            departmentId           : user.departmentId,
            admissionDate          : dayjs('2004-12-25').toDate(),
            isEnabled              : true,
            createdAt              : dayjs().toDate(),
            updatedAt              : dayjs().toDate(),
        })), {});
    },

    async down (queryInterface) {
        await queryInterface.bulkDelete('tasks', null, {});
        await queryInterface.bulkDelete('users', null, {});
    }
};
