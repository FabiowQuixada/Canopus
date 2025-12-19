import dayjs          from 'dayjs';
import Sequelize      from 'sequelize';
import modelValidator from '../model.validator.js';
import getModelHooks  from '../../util/hook.utils.js';

export default function createCommentModel(sequelize, ActionLog) {
    const Comment = sequelize.define('comment', {
        id : {
            type          : Sequelize.INTEGER,
            autoIncrement : true,
            allowNull     : false,
            primaryKey    : true
        },
        text : {
            type      : Sequelize.TEXT,
            allowNull : false,
            validate  : {
                notEmpty : modelValidator.notEmpty,
            },
        },
        wasEdited : {
            type : Sequelize.VIRTUAL,
            get() {
                return this.createdAt.getTime() != this.updatedAt.getTime();
            }
        },
        creationDate : {
            type : Sequelize.VIRTUAL,
            get() {
                return dayjs(this.getDataValue('createdAt'));
            }
        }
    }, {
        hooks: getModelHooks({ ActionLog })
    });

    return Comment;
};
