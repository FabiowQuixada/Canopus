import dayjs          from 'dayjs';
import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';
import CustomError    from '../../util/errors/custom.error.js';
import generalUtils   from '../../util/general.utils.js';
import { TIME_OFF }   from '../../util/constants.js';
import getModelHooks  from '../../util/hook.utils.js';

export default function createTimeOffModel(sequelize, ActionLog) {
    const TimeOff = sequelize.define('time_off', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        start : {
            type      : Sequelize.DATE,
            allowNull : false,
            validate  : {
                isDate   : modelValidator.isDate,
                isAfter  : modelValidator.isAfterInstituteCreation(),
                notEmpty : modelValidator.notEmpty,
            },
            get() {
                return dayjs(this.getDataValue('start'));
            }
        },
        end : {
            type         : Sequelize.DATE,
            defaultValue : null,
            validate     : {
                isAfterStartDate(value) {
                    if (!value) {
                        this.setDataValue('end', null);
                        return;
                    }

                    if (this.getDataValue('start') > this.getDataValue('end')) {
                        throw new CustomError('A data final deve ser posterior à inicial.');
                    }
                }
            },
            get() {
                return this.getDataValue('end') ?
                    dayjs(this.getDataValue('end')) :
                    { toString : () => '--' };
            }
        },
        reason : {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(TIME_OFF.MEMBER_REASON),
            validate : {
                isIn : modelValidator.isStrictlyIn(TIME_OFF.MEMBER_REASON),
                isConsistent(value) {
                    const isDeptTimeOff   = !!this.departmentId;
                    const validDeptValues = generalUtils
                        .getEnumValues(TIME_OFF.DEPARTMENT_REASON);

                    if (isDeptTimeOff && validDeptValues.indexOf(value) == -1) {
                        throw new CustomError('Razão de afastamento inválido para setor ou programa.');
                    }
                }
            },
            get() {
                const reasonOptions = !!this.departmentId ? 'DEPARTMENT_REASON' : 'MEMBER_REASON';

                return modelValidator.getSelect(
                    this.getDataValue('reason'),
                    TIME_OFF[reasonOptions]
                );
            }
        },
        description : {
            type     : Sequelize.TEXT,
            validate : {
                len : modelValidator.len(0, 200)
            }
        },
    }, {
        hooks: getModelHooks({ ActionLog })
    });

    return TimeOff;
};
