import dayjs          from 'dayjs';
import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';
import { TASK }       from '../../util/constants.js';
import getModelHooks  from '../../util/hook.utils.js';
import generalUtils   from '../../util/general.utils.js';
import i18n           from '../../i18n.js';

export default function createTaskModel(sequelize, ActionLog) {
    const getHooks = () => {
        const hooks = getModelHooks({ ActionLog });

        const upsertHook = async (instance) => {
            if (!instance.id) {
                instance.id = null;
            }

            if (!instance.assigneeId) {
                instance.assigneeId = null;
            }

            if (!instance.reviewerId) {
                instance.reviewerId = null;
            }

            if (!instance.dueDate.isValid()) {
                instance.dueDate = null;
            }
        };

        // TODO Upsert hook doesn't work;
        hooks.beforeCreate = upsertHook;
        hooks.beforeUpsert = upsertHook;
        hooks.beforeUpdate = upsertHook;

        return hooks;
    };

    const Task = sequelize.define('task', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        title : {
            type      : Sequelize.STRING,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            },
        },
        description : {
            type      : Sequelize.TEXT,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            },
        },
        status : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(TASK.STATUS),
            validate  : {
                isIn     : modelValidator.isIn(TASK.STATUS),
                notEmpty : modelValidator.notEmpty,
                notNull  : modelValidator.notNull,
            },
            get() {
                return modelValidator.getSelect(this.getDataValue('status'), TASK.STATUS);
            }
        },
        priority : {
            type      : Sequelize.INTEGER,
            allowNull : false,
            values    : generalUtils.toArray(TASK.PRIORITY),
            validate  : {
                isIn     : modelValidator.isIn(TASK.PRIORITY),
                notEmpty : modelValidator.notEmpty,
                notNull  : modelValidator.notNull,
            },
            get() {
                let description;
                let icon;

                if (this.isLowestPriority()) {
                    // TODO Internationalize this;
                    description = 'Mínima Prioridade';
                    icon = `<div title="${description}"><img src="/images/icons/task_priorities/lowest.png" alt="${description}" /></div>`;
                } else if (this.isLowPriority()) {
                    description = 'Baixa Prioridade';
                    icon = `<div title="${description}"><img src="/images/icons/task_priorities/low.png" alt="${description}" /></div>`;
                } else if (this.isMediumPriority()) {
                    description = 'Média Prioridade';
                    icon = `<div title="${description}"><img src="/images/icons/task_priorities/medium.png" alt="${description}" /></div>`;
                } else if (this.isHighPriority()) {
                    description = 'Alta Prioridade';
                    icon = `<div title="${description}"><img src="/images/icons/task_priorities/high.png" alt="${description}" /></div>`;
                } else if (this.isHighestPriority()) {
                    description = 'Máxima Prioridade';
                    icon = `<div title="${description}"><img src="/images/icons/task_priorities/highest.png" alt="${description}" /></div>`;
                }

                return {
                    description,
                    icon,
                    value : this.getDataValue('priority'),
                    iconDescription : `<div class="d-flex align-items-center">
                                        ${icon} ${description}
                                    </div>`,
                };
            },
        },
        dueDate : {
            type      : Sequelize.DATE,
            allowNull : true,
            get() {
                return dayjs(this.getDataValue('dueDate'));
            }
        },
        deadLineStatus : {
            type : Sequelize.VIRTUAL,
            get() {
                let description;
                let icon;

                const dueDate = this.dueDate;

                if (this.isOnTrack()) {
                    // TODO Internationalize this;
                    description = 'OK';
                    icon = `<div title="${description}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-circle-fill text-success" viewBox="0 0 16 16">
                                <circle cx="8" cy="8" r="5"/>
                            </svg>
                        </div>`;
                } else if (!dueDate || dueDate.isValid && !dueDate.isValid()) {
                    description = 'Sem prazo';
                    icon = `<div title="${description}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-circle-fill text-success" viewBox="0 0 16 16">
                                    <circle cx="8" cy="8" r="5"/>
                                </svg>
                            </div>`;
                } else if (this.isCloseToDueDate()) {
                    description = 'Perto do Prazo';
                    icon = `<div title="${description}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-circle-fill text-warning" viewBox="0 0 16 16">
                                <circle cx="8" cy="8" r="5"/>
                            </svg>
                        </div>`;
                } else if (this.isDelayed()) {
                    description = 'Atrasado';
                    icon = `<div title="${description}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-circle-fill text-danger" viewBox="0 0 16 16">
                                <circle cx="8" cy="8" r="5"/>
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
        hooks : getHooks()
    });

    Task.prototype.toString = function() {
        return i18n.t('model:task.label') + ' ' + this.id;
    };

    Task.prototype.isOpen = function() {
        return this.getDataValue('status') == TASK.STATUS.OPEN.value;
    };

    Task.prototype.isInProgress = function() {
        return this.getDataValue('status') == TASK.STATUS.IN_PROGRESS.value;
    };

    Task.prototype.isOnHold = function() {
        return this.getDataValue('status') == TASK.STATUS.ON_HOLD.value;
    };

    Task.prototype.isUnderReview = function() {
        return this.getDataValue('status') == TASK.STATUS.UNDER_REVIEW.value;
    };

    Task.prototype.isComplete = function() {
        return this.getDataValue('status') == TASK.STATUS.COMPLETE.value;
    };

    Task.prototype.isCancelled = function() {
        return this.getDataValue('status') == TASK.STATUS.CANCELLED.value;
    };

    Task.prototype.isLowestPriority = function() {
        return this.getDataValue('priority') == TASK.PRIORITY.LOWEST.value;
    };

    Task.prototype.isLowPriority = function() {
        return this.getDataValue('priority') == TASK.PRIORITY.LOW.value;
    };

    Task.prototype.isMediumPriority = function() {
        return this.getDataValue('priority') == TASK.PRIORITY.MEDIUM.value;
    };

    Task.prototype.isHighPriority = function() {
        return this.getDataValue('priority') == TASK.PRIORITY.HIGH.value;
    };

    Task.prototype.isHighestPriority = function() {
        return this.getDataValue('priority') == TASK.PRIORITY.HIGHEST.value;
    };

    Task.prototype.isOnTrack = function() {
        const diffInDays = this.dueDate.dayDiffTo(dayjs());

        return !this.isCancelled() && !this.isComplete() && diffInDays > 7;
    };

    Task.prototype.isCloseToDueDate = function() {
        return !this.isCancelled() && !this.isComplete() && !this.isOnTrack() && !this.isDelayed();
    };

    Task.prototype.isDelayed = function() {
        return !this.isCancelled() && !this.isComplete() && this.dueDate.isBefore(dayjs());
    };

    Task.prototype.isAssignedTo = function(user) {
        return this.assigneeId == user.id;
    };

    return Task;
};
