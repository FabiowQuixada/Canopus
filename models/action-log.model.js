import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';

export default function createActionLogModel(sequelize) {
    const ActionLog = sequelize.define('action_log', {
        id      : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        action  : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        model   : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        modelID : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        values  : {
            type      : Sequelize.JSON,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
    });

    return ActionLog;
};
