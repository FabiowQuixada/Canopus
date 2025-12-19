module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.addColumn('users', 'bloodType', {
            type : Sequelize.INTEGER,
        });
    },

    async down (queryInterface) {
        await queryInterface.removeColumn('users', 'bloodType');
    }
};
