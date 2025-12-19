const SCHEMA_NAME = process.env.DB_NAME;

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up (queryInterface) {
        await queryInterface.createSchema(SCHEMA_NAME, {});
    },

    async down (queryInterface) {
        await queryInterface.dropSchema(SCHEMA_NAME, {});
    }
};
