import dayjs          from 'dayjs';
import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';
import getModelHooks  from '../../util/hook.utils.js';
import CustomError    from '../../util/errors/custom.error.js';
import i18n           from '../../i18n.js';

export default function createPunchModel(sequelize, ActionLog) {
    const getHooks = () => {
        const hooks = getModelHooks({ ActionLog });

        // This hook is a workaround to:
        // isBefore : modelValidator.isNowOrBefore(),
        // which doesn't work;
        const upsertHook = async instance => {
            const nearFuture = dayjs().addMinutes(5);

            if (instance.clockInOut.isAfter(nearFuture)) {
                throw new CustomError(i18n.t('form:validation.date.noFuture'), 'clockInOut');
            }
        };

        // TODO Upsert hook doesn't work;
        hooks.beforeCreate = upsertHook;
        hooks.beforeUpsert = upsertHook;
        hooks.beforeUpdate = upsertHook;

        return hooks;
    };

    const Punch = sequelize.define('punch', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        clockInOut : {
            type      : Sequelize.DATE,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
                isAfter  : modelValidator.isAfterInstituteCreation(),
                // isBefore : modelValidator.isNowOrBefore(),
                isDate   : modelValidator.isDate,
            },
            get() {
                return dayjs(this.getDataValue('clockInOut'));
            }
        }
    }, {
        hooks : getHooks()
    });

    return Punch;
};
