import dayjs                    from 'dayjs';
import Sequelize                from 'sequelize';
import modelValidators          from '../model.validator.js';
import userModelUtils           from '../helpers/user.js';
import { USER, BOOLEAN, REGEX } from '../../util/constants.js';
import generalUtils             from '../../util/general.utils.js';
import passwordUtils            from '../../util/password.utils.js';
import getModelHooks            from '../../util/hook.utils.js';
import CustomError              from '../../util/errors/custom.error.js';
import documentUtils            from '../../../public/js/document.js';
import i18n                     from '../../i18n.js';

export default function createUserModel(sequelize, ActionLog) {
    const getHooks = () => {
        const hooks = getModelHooks({ ActionLog });

        const upsertHook = async (instance, options) => {
            if (options.req.session.user && !options.req.session.user.isAdmin()) {
                delete instance.role;
                delete instance.department;
                delete instance.admissionDate;
            }

            if (instance.isPersonWithDisability == BOOLEAN.false.value) {
                instance.disabilityType = USER.DISABILITY_TYPE.NONE.value;
            }
        };

        // TODO Upsert hook doesn't work;
        hooks.beforeCreate = upsertHook;
        hooks.beforeUpsert = upsertHook;
        hooks.beforeUpdate = upsertHook;

        return hooks;
    };

    const User = sequelize.define('user', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        name : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidators.notEmpty,
                len      : modelValidators.len(10, 200),
                is       : modelValidators.isLetterOnly,
            }
        },
        nickname : {
            type     : Sequelize.STRING,
            validate : {
                len : modelValidators.len(0, 50),
                isValid(value) {
                    if (value && !REGEX.LETTERS_ONLY.test(value)) {
                        throw new CustomError(i18n.t('form:validation.onlyLetters'));
                    }

                    if (value && !REGEX.TWO_WORDS.test(value)) {
                        throw new CustomError(i18n.t('form:validation.nickname.twoWords'));
                    }
                }
            }
        },
        email : {
            type      : Sequelize.STRING,
            allowNull : false,
            unique    : modelValidators.uniqueEmail,
            validate  : {
                notEmpty : modelValidators.notEmpty,
                isEmail  : modelValidators.isEmail,
            }
        },
        password : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidators.notEmpty,
            },
            set(rawPassword) {
                if (!rawPassword.startsWith('$2b$')) {
                    if (!rawPassword) {
                        throw new CustomError(i18n.t('form:validation.required'));
                    }

                    if (!REGEX.PASSWORD.test(rawPassword)) {
                        throw new CustomError(i18n.t('form:validation.password.invalid'));
                    }

                    const encryptedPassword = passwordUtils.hashSync(rawPassword);

                    this.setDataValue('password', encryptedPassword);
                }
            }
        },
        isActive : {
            type : Sequelize.VIRTUAL,
            get() {
                if (this.timesOff) {
                    const today = dayjs();

                    for (let i = 0; i < this.timesOff.length; i++) {
                        const timeOff = this.timesOff[i];
                        const timeOffEnd = dayjs.isDayjs(timeOff.end) ? timeOff.end : dayjs('9999-12-31');

                        if (today.isBetween(timeOff.start, timeOffEnd)) {
                            return false;
                        }
                    }
                }

                return true;
            },
        },
        status : {
            type : Sequelize.VIRTUAL,
            get() {
                let description;
                let icon;

                if (!this.isEnabled) {
                    description = i18n.t('model:user.attribute.status.values.disabled');
                    icon = `<div title="${description}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="text-danger bi bi-person-fill-x ms-3 me-1" viewBox="0 0 16 16">
                                    <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path>
                                    <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m-.646-4.854.646.647.646-.647a.5.5 0 0 1 .708.708l-.647.646.647.646a.5.5 0 0 1-.708.708l-.646-.647-.646.647a.5.5 0 0 1-.708-.708l.647-.646-.647-.646a.5.5 0 0 1 .708-.708"></path>
                                </svg>
                            </div>`;
                } else if (this.isActive) {
                    description = i18n.t('model:user.attribute.status.values.active');
                    icon = `<div title="${description}">
                                <svg class="text-success bi bi-person-fill-check ms-3 me-1" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144l-.774-.773a.5.5 0 0 1 .708-.708l.547.548 1.17-1.951a.5.5 0 1 1 .858.514M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0"></path>
                                    <path d="M2 13c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path>
                                </svg>
                            </div>`;
                } else {
                    description = i18n.t('model:user.attribute.status.values.inactive');
                    icon = `<div title="${description}">
                                <svg class="text-inactive bi bi-person-fill-x ms-3 me-1" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path>
                                    <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m-.646-4.854.646.647.646-.647a.5.5 0 0 1 .708.708l-.647.646.647.646a.5.5 0 0 1-.708.708l-.646-.647-.646.647a.5.5 0 0 1-.708-.708l.647-.646-.647-.646a.5.5 0 0 1 .708-.708"></path>
                                </svg>
                            </div>`;
                }

                return {
                    description,
                    icon,
                    iconDescription : `<div class="d-flex align-items-center">
                                            <span>${icon}</span>
                                            <span class="d-none d-md-inline">${description}</span>
                                        </div>`,
                };
            },
        },
        isEnabled : {
            type         : Sequelize.BOOLEAN,
            defaultValue : true,
        },
        cpf: {
            type      : Sequelize.STRING,
            allowNull : false,
            unique    : modelValidators.uniqueCpf,
            validate  : {
                notEmpty : modelValidators.notEmpty,
                isValidCpf(cpf) {
                    if (!documentUtils.validateCpf(cpf)) {
                        throw new CustomError(i18n.t('model:user.attribute.cpf.validation.invalid'));
                    }
                }
            }
        },
        resetPasswordToken : Sequelize.STRING,
        resetPasswordTokenExpDate : {
            type     : Sequelize.DATE,
            validate : {
                isDate : modelValidators.isDate,
            }
        },
        cellphone : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                is       : modelValidators.isCellphone,
                notEmpty : modelValidators.notEmpty,
            }
        },
        homephone : {
            type     : Sequelize.STRING,
            validate : {
                is : modelValidators.isHomePhone
            }
        },
        birthday : {
            type      : Sequelize.DATE,
            allowNull : false,
            validate  : {
                // TODO isAfter : ... 18 years min
                notEmpty  : modelValidators.notEmpty,
                isDate    : modelValidators.isDate,
            },
            get() {
                return dayjs(this.getDataValue('birthday'));
            }
        },
        nationality : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(USER.NATIONALITY),
            validate  : {
                isIn     : modelValidators.isStrictlyIn(USER.NATIONALITY),
                notEmpty : modelValidators.notEmpty,
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('nationality'), USER.NATIONALITY);
            }
        },
        maritalStatus : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(USER.MARITAL_STATUS),
            validate  : {
                isIn     : modelValidators.isStrictlyIn(USER.MARITAL_STATUS),
                notEmpty : modelValidators.notEmpty,
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('maritalStatus'), USER.MARITAL_STATUS);
            }
        },
        role : {
            type      : Sequelize.INTEGER,
            values    : generalUtils.toArray(USER.ROLE),
            allowNull : false,
            validate  : {
                isIn     : modelValidators.isStrictlyIn(USER.ROLE),
                notEmpty : modelValidators.notEmpty,
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('role'), USER.ROLE);
            }
        },
        profession : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                len      : modelValidators.len(5, 100)
            },
        },
        address : {
            type       : Sequelize.STRING,
            allowNull  : false,
            validate   : {
                notEmpty : modelValidators.notEmpty,
                len      : modelValidators.len(0, 100)
            }
        },
        city : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(USER.CITIES),
            validate  : {
                isIn     : modelValidators.isStrictlyIn(USER.CITIES),
                notEmpty : modelValidators.notEmpty,
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('city'), USER.CITIES);
            }
        },
        neighborhood : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidators.notEmpty,
                len      : modelValidators.len(0, 100)
            }
        },
        educationLevel : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(USER.EDUCATION_LEVEL),
            validate  : {
                isIn     : modelValidators.isStrictlyIn(USER.EDUCATION_LEVEL),
                notEmpty : modelValidators.notEmpty,
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('educationLevel'), USER.EDUCATION_LEVEL);
            }
        },
        race : {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(USER.RACE),
            validate : {
                isIn : modelValidators.isIn(USER.RACE),
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('race'), USER.RACE);
            }
        },
        sexualOrientation : {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(USER.SEXUAL_ORIENTATION),
            validate : {
                isIn : modelValidators.isIn(USER.SEXUAL_ORIENTATION),
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('sexualOrientation'), USER.SEXUAL_ORIENTATION);
            }
        },
        gender : {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(USER.GENDER),
            validate : {
                isIn : modelValidators.isIn(USER.GENDER),
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('gender'), USER.GENDER);
            }
        },
        isPersonWithDisability : {
            type : Sequelize.BOOLEAN,
        },
        disabilityType : {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(USER.DISABILITY_TYPE),
            validate : {
                isIn : modelValidators.isIn(USER.DISABILITY_TYPE),
                isPersonWithDisability(disabilityTypeValue) {
                    const isPcd = this.getDataValue('isPersonWithDisability') == '1';

                    if (isPcd && disabilityTypeValue == USER.DISABILITY_TYPE.NONE.value) {
                        throw new CustomError(i18n.t('model:user.attribute.disabilityType.validation.required'));
                    } else if (!isPcd) {
                        this.setDataValue('disabilityType', USER.DISABILITY_TYPE.NONE.value);
                    }
                }
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('disabilityType'), USER.DISABILITY_TYPE);
            }
        },
        contactName : {
            type     : Sequelize.STRING,
            validate : {
                len : modelValidators.len(0, 100),
            }
        },
        contactPhone : {
            type     : Sequelize.STRING,
            validate : {
                is : modelValidators.isCellphone
            },
        },
        dietaryRestrictions : {
            type     : Sequelize.TEXT,
            validate : {
                len : modelValidators.len(0, 200)
            }
        },
        medicalConditions : {
            type     : Sequelize.TEXT,
            validate : {
                len : modelValidators.len(0, 200)
            }
        },
        admissionDate : {
            type      : Sequelize.DATE,
            validate  : {
                notEmpty : modelValidators.notEmpty,
                isDate   : modelValidators.isDate,
            },
            get() {
                return this.getDataValue('admissionDate') ?
                    dayjs(this.getDataValue('admissionDate')) :
                    { toString : () => '--' };
            }
        },
        acceptsWhatsappNotification : {
            type         : Sequelize.BOOLEAN,
        },
        acceptsEmailNotification : {
            type : Sequelize.BOOLEAN,
        },
        bloodType: {
            type     : Sequelize.INTEGER,
            values   : generalUtils.toArray(USER.BLOOD_TYPE),
            validate : {
                isIn : modelValidators.isIn(USER.BLOOD_TYPE),
            },
            get() {
                return modelValidators.getSelect(this.getDataValue('bloodType'), USER.BLOOD_TYPE);
            }
        },
    }, {
        hooks : getHooks()
    }
    );

    User.prototype.isCoordinator = function() {
        return this.role.value == USER.ROLE.COORDINATOR.value;
    };

    User.prototype.isCoordinatorOf = function(department) {
        return this.isCoordinator() && this.getDataValue('departmentId') == department.id;
    };

    User.prototype.isDirector = function() {
        return this.role.value == USER.ROLE.DIRECTOR.value;
    };

    User.prototype.isVicePresident = function() {
        return this.role.value == USER.ROLE.VICE_PRESIDENT.value;
    };

    User.prototype.isPresident = function() {
        return this.role.value == USER.ROLE.PRESIDENT.value;
    };

    User.prototype.isAdmin = function() {
        return this.isCoordinator() ||
            this.isDirector() ||
            this.isPresident() ||
            this.isVicePresident() ||
            this.isSuperAdmin();
    };

    User.prototype.isSuperAdmin = function() {
        return this.role.value == USER.ROLE.SUPER_ADMIN.value;
    };

    // TODO Handle multiple departments?
    User.prototype.getDepartmentName = function() {
        if (this.department) {
            return this.department + (this.subDepartment ? '/' + this.subDepartment : '');
        }

        return '--';
    };

    User.prototype.toString = function() {
        return this.nickname || this.name.split(' ')[0];
    };

    User.prototype.getStructuredPunchData = async function () {
        return userModelUtils.getStructuredPunchData(this);
    };

    User.prototype.getPunchPendencies = async function () {
        return userModelUtils.getPunchPendencies(this);
    };

    return User;
};
