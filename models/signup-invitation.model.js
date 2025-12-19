import Sequelize        from 'sequelize';
import modelValidator   from '../model.validator.js';
import generalValidator from '../../util/general.utils.js';
import { USER }         from '../../util/constants.js';
import getModelHooks    from '../../util/hook.utils.js';
import i18n             from '../../i18n.js';

export default function createSignUpInvitationModel(sequelize, Department, ActionLog) {
    const SignUpInvitation = sequelize.define('signup_invitation', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        email : {
            type      : Sequelize.STRING,
            allowNull : false,
            unique    : {
                args : true,
                msg  : i18n.t('model:invitation.attribute.email.validation.unique'),
            },
            validate  : {
                isEmail  : modelValidator.isEmail,
                notEmpty : modelValidator.notEmpty,
            }
        },
        role : {
            type      : Sequelize.INTEGER,
            values    : generalValidator.toArray(USER.ROLE),
            allowNull : false,
            validate  : {
                isIn     : modelValidator.isStrictlyIn(USER.ROLE),
                notEmpty : modelValidator.notEmpty,
            },
            get() {
                return modelValidator.getSelect(this.getDataValue('role'), USER.ROLE);
            }
        },
        wasTokenUsed : {
            type         : Sequelize.BOOLEAN,
            defaultValue : false,
        },
        token : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            }
        },
        status : {
            type : Sequelize.VIRTUAL,
            get() {
                let description;
                let icon;

                if (this.wasTokenUsed) {
                    description = i18n.t('model:invitation.attribute.status.values.1');
                    icon = `<div title="${description}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-patch-check-fill text-success" viewBox="0 0 16 16">
                                <path d="M10.067.87a2.89 2.89 0 0 0-4.134 0l-.622.638-.89-.011a2.89 2.89 0 0 0-2.924 2.924l.01.89-.636.622a2.89 2.89 0 0 0 0 4.134l.637.622-.011.89a2.89 2.89 0 0 0 2.924 2.924l.89-.01.622.636a2.89 2.89 0 0 0 4.134 0l.622-.637.89.011a2.89 2.89 0 0 0 2.924-2.924l-.01-.89.636-.622a2.89 2.89 0 0 0 0-4.134l-.637-.622.011-.89a2.89 2.89 0 0 0-2.924-2.924l-.89.01zm.287 5.984-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7 8.793l2.646-2.647a.5.5 0 0 1 .708.708"/>
                            </svg>
                        </div>`;
                } else {
                    description = i18n.t('model:invitation.attribute.status.values.0');
                    icon = `<div title="${description}">
                            <svg class="bi bi-clock-history text-primary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022zm2.004.45a7 7 0 0 0-.985-.299l.219-.976q.576.129 1.126.342zm1.37.71a7 7 0 0 0-.439-.27l.493-.87a8 8 0 0 1 .979.654l-.615.789a7 7 0 0 0-.418-.302zm1.834 1.79a7 7 0 0 0-.653-.796l.724-.69q.406.429.747.91zm.744 1.352a7 7 0 0 0-.214-.468l.893-.45a8 8 0 0 1 .45 1.088l-.95.313a7 7 0 0 0-.179-.483m.53 2.507a7 7 0 0 0-.1-1.025l.985-.17q.1.58.116 1.17zm-.131 1.538q.05-.254.081-.51l.993.123a8 8 0 0 1-.23 1.155l-.964-.267q.069-.247.12-.501m-.952 2.379q.276-.436.486-.908l.914.405q-.24.54-.555 1.038zm-.964 1.205q.183-.183.35-.378l.758.653a8 8 0 0 1-.401.432z"></path>
                                <path d="M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0z"></path>
                                <path d="M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5"></path>
                            </svg>
                        </div>`;
                }

                return {
                    description,
                    icon,
                    iconDescription : `<div class="d-flex align-items-center">
                                        ${icon} ${description}
                                    </div>`,
                };
            },
        },
    }, {
        hooks: getModelHooks({ ActionLog })
    });

    SignUpInvitation.findByToken = async function (token) {
        if (!token) {
            return null;
        }

        return await this.findOne({
            include: [
                { model : Department, as : 'department' },
                { model : Department, as : 'subDepartment' }
            ],
            where: {
                token,
            }
        });
    };

    return  SignUpInvitation;
};
