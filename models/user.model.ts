import { Table, Column, Model, DataType, BeforeCreate, BeforeUpdate, Default, Unique, AllowNull, Length, Is } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';
import { REGEX, USER } from '../lib/constants';
import { getTranslations } from 'next-intl/server';
import type { UserDTO } from '@/types/user';

// TODO Study this file

const t = await getTranslations('Model');

// Types
interface StatusInfo {
  description: string;
  icon: string;
  iconDescription: string;
}

const getAttributeData = (instance: User, attr: string) => {
  const type = User
    .getAttributes()[attr]
    .type
    .toString()
    .toLocaleLowerCase();

  return {
    type: type,
    value: type == 'datetime' ? instance[attr]?.toISOString().slice(0, 10) : instance[attr],
    required: User.getAttributes()[attr]?.allowNull == false,
  }
}

@Table({
	tableName: 'users',
	timestamps: true,
})
export class User extends Model {
  @Column({
  	type: DataType.INTEGER,
  	autoIncrement: true,
  	primaryKey: true,
  })
	declare id: number;

  @AllowNull(false)
  @Length({ min: 10, max: 200, msg: t('Common.fieldLengthRange', { min: 10, max: 200 }) })
  @Is('onlyLetters', (value: string) => {
  	if (!REGEX.LETTERS_ONLY.test(value)) {
  		throw new Error(t('Common.onlyLetters'));
  	}
  })
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare name: string;

  @Length({ max: 50 })
  @Is('validNickname', (value: string) => {
  	if (value && !REGEX.LETTERS_ONLY.test(value)) {
  		throw new Error(t('Common.onlyLetters'));
  	}
  	if (value && !REGEX.TWO_WORDS.test(value)) {
  		throw new Error(t('User.Attributes.nickname.Validations.invalidNickname'));
  	}
  })
  @Column(DataType.STRING)
  declare nickname?: string;

  @AllowNull(false)
  @Unique
  @Is('email', (value: string) => {
  	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
  		throw new Error(t('Common.invalidEmail'));
  	}
  })
  @Column({
    type:DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare email: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare password: string;

  @Default(true)
  @Column(DataType.BOOLEAN)
  declare isEnabled: boolean;

  @AllowNull(false)
  @Unique
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare cpf: string;

  @Column(DataType.STRING)
  declare resetPasswordToken?: string;

  @Column(DataType.DATE)
  declare resetPasswordTokenExpDate?: Date;

  @AllowNull(false)
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare cellphone: string;

  @Column(DataType.STRING)
  declare homephone?: string;

  @AllowNull(false)
  @Column({
    type: DataType.DATE,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare birthday: Date;

  @AllowNull(false)
  @Column({
    type: DataType.INTEGER,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare nationality: number;

  @AllowNull(false)
  @Column({
    type:DataType.INTEGER,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare maritalStatus: number;

  @AllowNull(false)
  @Column({
    type: DataType.INTEGER,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare role: number;

  @AllowNull(false)
  @Length({ min: 5, max: 100 })
  @Column({
    type:DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare profession: string;

  @AllowNull(false)
  @Length({ max: 100 })
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare address: string;

  @AllowNull(false)
  @Column({
    type: DataType.INTEGER,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare city: number;

  @AllowNull(false)
  @Length({ max: 100 })
  @Column({
    type: DataType.STRING,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare neighborhood: string;

  @AllowNull(false)
  @Column({
    type: DataType.INTEGER,
    validate: {
      notNull: {
        msg: t('Common.mandatoryField'),
      },
    },
  })
  declare educationLevel: number;

  @Column(DataType.INTEGER)
  declare race?: number;

  @Column(DataType.INTEGER)
  declare gender?: number;

  @Column(DataType.BOOLEAN)
  declare isPersonWithDisability?: boolean;

  @Column(DataType.INTEGER)
  declare disabilityType?: number;

  @Length({ max: 100 })
  @Column(DataType.STRING)
  declare contactName?: string;

  @Column(DataType.STRING)
  declare contactPhone?: string;

  @Length({ max: 200 })
  @Column(DataType.TEXT)
  declare dietaryRestrictions?: string;

  @Length({ max: 200 })
  @Column(DataType.TEXT)
  declare medicalConditions?: string;

  @Column(DataType.DATE)
  declare admissionDate?: Date;

  @Column(DataType.BOOLEAN)
  declare acceptsWhatsappNotification?: boolean;

  @Column(DataType.BOOLEAN)
  declare acceptsEmailNotification?: boolean;

  @Column(DataType.INTEGER)
  declare bloodType?: number;

  @Column(DataType.INTEGER)
  declare departmentId?: number;

  // Virtual properties
  get isActive(): boolean {
  	// Implement time off logic
  	return true;
  }

  get status(): StatusInfo {
  	let description: string;
  	let icon: string;

  	// TODO extract to somewhere else
  	if (!this.isEnabled) {
  		description = t('User.Attributes.status.Values.leftOrg');
  		icon = `<div title="${description}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="text-danger bi bi-person-fill-x ms-3 me-1" viewBox="0 0 16 16"><path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path><path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m-.646-4.854.646.647.646-.647a.5.5 0 0 1 .708.708l-.647.646.647.646a.5.5 0 0 1-.708.708l-.646-.647-.646.647a.5.5 0 0 1-.708-.708l.647-.646-.647-.646a.5.5 0 0 1 .708-.708"></path></svg></div>`;
  	} else if (this.isActive) {
  		description = t('User.Attributes.status.Values.active');
  		icon = `<div title="${description}"><svg class="text-success bi bi-person-fill-check ms-3 me-1" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144l-.774-.773a.5.5 0 0 1 .708-.708l.547.548 1.17-1.951a.5.5 0 1 1 .858.514M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0"></path><path d="M2 13c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path></svg></div>`;
  	} else {
  		description = t('User.Attributes.status.Values.inactive');
  		icon = `<div title="${description}"><svg class="text-inactive bi bi-person-fill-x ms-3 me-1" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4"></path><path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m-.646-4.854.646.647.646-.647a.5.5 0 0 1 .708.708l-.647.646.647.646a.5.5 0 0 1-.708.708l-.646-.647-.646.647a.5.5 0 0 1-.708-.708l.647-.646-.647-.646a.5.5 0 0 1 .708-.708"></path></svg></div>`;
  	}

  	return {
  		description,
  		icon,
      // TODO Extract it to a component
  		iconDescription: `<div class="d-flex align-items-center"><span>${icon}</span><span class="d-none d-md-inline">${description}</span></div>`,
  	};
  }

  // Hooks
  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: User) {
  	if (instance.changed('password') && instance.password && !instance.password.startsWith('$2b$')) {
  		if (!REGEX.PASSWORD.test(instance.password)) {
  			throw new Error(t('User.Attributes.password.Validations.invalid'));
  		}
  		instance.password = await bcrypt.hash(instance.password, 10);
  	}
  }

  // Instance methods
  getInitials(): string {
  	return this.name
  		.split(' ')
  		.map((n) => n[0])
  		.join('')
  		.toUpperCase()
  		.slice(0, 2);
  }

  isCoordinator(): boolean {
  	return this.role === USER.ROLE.COORDINATOR.value;
  }

  isCoordinatorOf(department: any): boolean {
  	return this.isCoordinator() && this.departmentId === department.id;
  }

  isDirector(): boolean {
  	return this.role === USER.ROLE.DIRECTOR.value;
  }

  isVicePresident(): boolean {
  	return this.role === USER.ROLE.VICE_PRESIDENT.value;
  }

  isPresident(): boolean {
  	return this.role === USER.ROLE.PRESIDENT.value;
  }

  isAdmin(): boolean {
  	return (
  		this.isCoordinator() ||
      this.isDirector() ||
      this.isPresident() ||
      this.isVicePresident() ||
      this.isSuperAdmin()
  	);
  }

  isSuperAdmin(): boolean {
  	return this.role === USER.ROLE.SUPER_ADMIN.value;
  }

  getDepartmentName(): string {
  	// Implement department name logic
  	return '--';
  }

  toString(): string {
  	return this.nickname || this.name.split(' ')[0];
  }

  toDto(): UserDTO {
    return {
      id: getAttributeData(this, 'id'),
      name: getAttributeData(this, 'name'),
      nickname: getAttributeData(this, 'nickname'),
      nationality: getAttributeData(this, 'nationality'),
      email: getAttributeData(this, 'email'),
      cpf: getAttributeData(this, 'cpf'),
      cellphone: getAttributeData(this, 'cellphone'),
      homephone: getAttributeData(this, 'homephone'),
      birthday: getAttributeData(this, 'birthday'),
      maritalStatus: getAttributeData(this, 'maritalStatus'),
      educationLevel: getAttributeData(this, 'educationLevel'),
      race: getAttributeData(this, 'race'),
      profession: getAttributeData(this, 'profession'),
      gender: getAttributeData(this, 'gender'),
      isPersonWithDisability: getAttributeData(this, 'isPersonWithDisability'),
      disabilityType: getAttributeData(this, 'disabilityType'),
      contactName: getAttributeData(this, 'contactName'),
      contactPhone: getAttributeData(this, 'contactPhone'),
      dietaryRestrictions: getAttributeData(this, 'dietaryRestrictions'),
      medicalConditions: getAttributeData(this, 'medicalConditions'),
      address: getAttributeData(this, 'address'),
      neighborhood: getAttributeData(this, 'neighborhood'),
      city: getAttributeData(this, 'city'),
      admissionDate: getAttributeData(this, 'admissionDate'),
      acceptsEmailNotification: getAttributeData(this, 'acceptsEmailNotification'),
      acceptsWhatsappNotification: getAttributeData(this, 'acceptsWhatsappNotification'),
      role: getAttributeData(this, 'role'),
      departmentId: getAttributeData(this, 'departmentId'),
      isEnabled: getAttributeData(this, 'isEnabled'),
      isCoordinator: {
        type: 'boolean',
        value: this.isCoordinator(),
      },
      isAdmin: {
        type: 'boolean',
        value: this.isAdmin(),
      },
      isSuperAdmin: {
        type: 'boolean',
        value: this.isSuperAdmin(),
      },
      initials: {
        type: 'string',
        value: this.getInitials(),
      },
      __model__: 'User',
    };
  }
}

export default User;
