import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';
import generalUtils   from '../../util/general.utils.js';
import { DEPARTMENT } from '../../util/constants.js';
import getModelHooks  from '../../util/hook.utils.js';

export default function createDepartmentModel(sequelize, ActionLog) {
    const Department = sequelize.define('department', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        type : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(DEPARTMENT.TYPES),
            validate  : {
                isIn     : modelValidator.isStrictlyIn(DEPARTMENT.TYPES),
                notEmpty : modelValidator.notEmpty,
            },
            get() {
                return modelValidator.getSelect(this.getDataValue('type'), DEPARTMENT.TYPES);
            }
        },
        name : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        description : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        whatsAppGroupId : {
            type      : Sequelize.STRING,
        },
    }, {
        hooks: getModelHooks({ ActionLog })
    });

    Department.prototype.toString = function() {
        return this.name;
    };

    return Department;
};
