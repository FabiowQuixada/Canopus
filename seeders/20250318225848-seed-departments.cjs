module.exports = {
    async up (queryInterface, Sequelize) {

        // eslint-disable-next-line no-undef
        const dayjs = require('dayjs');
        const { DEPARTMENT } = await import('../lib/constants.js');

        await queryInterface.sequelize.query(
            'DELETE FROM departments',
            { type: Sequelize.QueryTypes.DELETE }
        );

        const programData = [
            'GRU',
            'Clima de Urgência',
            'GTAR'];
        const sectorData = [
            'Presidência',
            'Políticas Públicas',
            'Educação Socioambiental',
            'Desenvolvimento Institucional',
            'Comunicação e Marketing',
            'Desenvolvimento do Sistema'];
        const gruSubProgramsData = [
            'Grupo de Estudos',
            'Limpeza',
            'Educação Ambiental'];
        const gtarSubProgramsData = [
            'Campo',
            'Veterinária',
            'Educação Ambiental'];

        // Programs;
        await queryInterface.bulkInsert('departments', programData.map(programName => ({
            type        : DEPARTMENT.TYPES.PROGRAM.value,
            name        : programName,
            description : programName,
            createdAt   : dayjs().toDate(),
            updatedAt   : dayjs().toDate(),
        })), {});

        const gruDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "GRU"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        const gtarDepartment = (await queryInterface.sequelize.query(
            'SELECT * FROM departments WHERE name = "GTAR"',
            { type: Sequelize.QueryTypes.SELECT }
        ))[0];

        // Sectors;
        await queryInterface.bulkInsert('departments', sectorData.map(sectorName => ({
            type        : DEPARTMENT.TYPES.SECTOR.value,
            name        : sectorName,
            description : sectorName,
            createdAt   : dayjs().toDate(),
            updatedAt   : dayjs().toDate(),
        })), {});

        // GRU Subprograms;
        await queryInterface.bulkInsert('departments', gruSubProgramsData.map(subProgramName => ({
            type               : DEPARTMENT.TYPES.SUBPROGRAM.value,
            name               : subProgramName,
            description        : subProgramName,
            parentDepartmentId : gruDepartment.id,
            createdAt          : dayjs().toDate(),
            updatedAt          : dayjs().toDate(),
        })), {});

        // GTAR Subprograms;
        await queryInterface.bulkInsert('departments', gtarSubProgramsData.map(subProgramName => ({
            type               : DEPARTMENT.TYPES.SUBPROGRAM.value,
            name               : subProgramName,
            description        : subProgramName,
            parentDepartmentId : gtarDepartment.id,
            createdAt          : dayjs().toDate(),
            updatedAt          : dayjs().toDate(),
        })), {});
    },

    async down (queryInterface) {
        await queryInterface.bulkDelete('departments', null, {});
    }
};
