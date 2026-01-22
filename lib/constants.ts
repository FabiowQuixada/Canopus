import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

// TODO Study this file
// TODO Translate this file

// Type definitions
interface SelectOption {
  value: number;
  label: string;
}

interface BooleanOption extends SelectOption {
  bool: boolean;
}

type Regex = Record<string, RegExp>;
type SelectMap = Record<string, SelectOption>;
type StatusMap = Record<string, SelectOption>;
type ReasonMap = Record<string, SelectOption>;

// TODO Move this to form-utils.ts
export function getDropDownOptions(selectMap: SelectMap) {
	return Object.entries(selectMap)
		.filter(([key]) => key !== 'NONE')
		.map(([_key, option]) => ({
			value: option.value.toString(),
			label: option.label || option.toString?.() || '',
		}));
}

export const REGEX: Regex = {
	// TODO Make correct phone REGEXes and allow empty values
	GENERIC_PHONE : /^\([1-9]{2}\) (?:[0-9]{4}|9 [0-9]{4})\-[0-9]{4}$|^$/,
	CELLPHONE     : /^\([1-9]{2}\) (?:[2-8]|9 [0-9])[0-9]{3}\-[0-9]{4}$|^$/,
	HOME_PHONE    : /^\([1-9]{2}\) (?:[2-8]|9 [0-9])[0-9]{3}\-[0-9]{4}$|^$/,
	CPF           : /^[0-9]{3}\.?[0-9]{3}\.?[0-9]{3}\-?[0-9]{2}$/i,
	CNPJ          : /^[0-9]{2}\.?[0-9]{3}\.?[0-9]{3}\/?[0-9]{4}\-?[0-9]{2}$/i,
	LETTERS_ONLY  : /^[A-Za-záàâãéèêíïóôõöúçñÁÀÂÃÉÈÍÏÓÔÕÖÚÇÑ ]*$/i,
	PASSWORD      : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,}$/,
	TWO_WORDS     : /(\w+\s+\w+)/,
};

export const USER: {
  NATIONALITY: SelectMap;
  MARITAL_STATUS: SelectMap;
  EDUCATION_LEVEL: SelectMap;
  ROLE: SelectMap;
  DISABILITY_TYPE: SelectMap;
  RACE: SelectMap;
  GENDER: SelectMap;
  CITIES: SelectMap;
  BLOOD_TYPE: SelectMap;
} = {
	NATIONALITY : {
		NONE        : { value : 0, label : '' },
		BRASILEIRO  : { value : 1, label : 'Brasileiro(a)' },
		ESTRANGEIRO : { value : 2, label : 'Estrangeiro(a)' },
	},
	MARITAL_STATUS : {
		NONE                   : { value : 0, label : '' },
		SOLTEIRO               : { value : 1, label : 'Solteiro(a)' },
		CASADO                 : { value : 2, label : 'Casado(a)' },
		SEPARADO_JUDICIALMENTE : { value : 3, label : 'Separado(a) judicialmente' },
		DIVORCIADO             : { value : 4, label : 'Divorciado(a)' },
		VIUVO                  : { value : 5, label : 'Viúvo(a)' }
	},
	EDUCATION_LEVEL : {
		NONE          : { value : 0, label : '' },
		EM_INCOMPLETO : { value : 1, label : 'Ensino Médio Incompleto' },
		EM_COMPLETO   : { value : 2, label : 'Ensino Médio Completo' },
		ES_INCOMPLETO : { value : 3, label : 'Ensino Superior Incompleto' },
		ES_COMPLETO   : { value : 4, label : 'Ensino Superior Completo' },
		MS_INCOMPLETO : { value : 5, label : 'Mestrado Incompleto' },
		MS_COMPLETO   : { value : 6, label : 'Mestrado Completo' },
		DT_INCOMPLETO : { value : 7, label : 'Doutorado Incompleto' },
		DT_COMPLETO   : { value : 8, label : 'Doutorado Completo' },
	},
	ROLE : {
		NONE           : { value : 0, label : '' },
		VOLUNTEER      : { value : 1, label : 'Voluntário(a)' },
		COORDINATOR    : { value : 2, label : 'Coordenador(a)' },
		ASSOCIATE      : { value : 3, label : 'Associado(a)' },
		DIRECTOR       : { value : 4, label : 'Diretor(a)' },
		VICE_PRESIDENT : { value : 5, label : 'Vice-Presidente' },
		PRESIDENT      : { value : 6, label : 'Presidente' },
		SUPER_ADMIN    : { value : 50, label : 'Super Admin' },
	},
	DISABILITY_TYPE : {
		NONE      : { value : 0, label : '' },
		AUDITIVA  : { value : 1, label : 'Auditiva' },
		VISUAL    : { value : 2, label : 'Visual' },
		FISICA    : { value : 3, label : 'Física' },
		PSIQUICA  : { value : 4, label : 'Psíquica (ou Mental)' },
		REUMATICA : { value : 5, label : 'Reumática' },
	},
	RACE : {
		NONE     : { value : 0, label : '' },
		AMARELA  : { value : 1, label : 'Amarela' },
		BRANCA   : { value : 2, label : 'Branca' },
		INDIGENA : { value : 3, label : 'Indígena' },
		PARDA    : { value : 4, label : 'Parda' },
		PRETA    : { value : 5, label : 'Preta' },
	},
	GENDER : {
		NONE         : { value : 0, label : '' },
		AGENERO      : { value : 1, label : 'Agênero' },
		FLUIDO       : { value : 2, label : 'Gênero Fluido' },
		N_BINARIE    : { value : 3, label : 'Não-Binárie' },
		HOMEM_CIS    : { value : 4, label : 'Homem Cisgênero' },
		HOMEM_TRANS  : { value : 5, label : 'Homem Transgênero' },
		MULHER_CIS   : { value : 6, label : 'Mulher Cisgênero' },
		MULHER_TRANS : { value : 7, label : 'Mulher Transgênero' },
		TRAVESTI     : { value : 8, label : 'Travesti' },
	},
	CITIES : {
		NONE      : { value : 0, label : '' },
		FORTALEZA : { value : 1, label : 'Fortaleza' },
		MARACANAU : { value : 2, label : 'Maracanaú' },
		AQUIRAZ   : { value : 3, label : 'Aquiraz' },
		EUSEBIO   : { value : 4, label : 'Eusébio' },
		OUTRA     : { value : 5, label : 'Outro' }
	},
	BLOOD_TYPE : {
		NONE     : { value : 0, label : '' },
		A_PLUS   : { value : 1, label : 'A+' },
		A_MINUS  : { value : 2, label : 'A-' },
		B_PLUS   : { value : 3, label : 'B+' },
		B_MINUS  : { value : 4, label : 'B-' },
		AB_PLUS  : { value : 5, label : 'AB+' },
		AB_MINUS : { value : 6, label : 'AB-' },
		O_PLUS   : { value : 7, label : 'O+' },
		O_MINUS  : { value : 8, label : 'O-' },
	}
};

export const PUNCH: {
  STATUS: Record<string, number>;
} = {
	STATUS : {
		IN_PROGRESS  : 0,
		MISSING_DATA : 1,
		ALL_GOOD     : 2
	}
};

export const DEPARTMENT: {
  TYPES: SelectMap;
} = {
	TYPES : {
		NONE       : { value : 0, label : '' },
		SECTOR     : { value : 1, label : 'Setor' },
		PROGRAM    : { value : 2, label : 'Programa' },
		SUBPROGRAM : { value : 3, label : 'Subprograma' },
	}
};

export const TASK: {
  STATUS: StatusMap;
  PRIORITY: StatusMap;
} = {
	STATUS : {
		OPEN         : { value : 1,  label : 'Em Aberto' },
		IN_PROGRESS  : { value : 2,  label : 'Em Progresso' },
		ON_HOLD      : { value : 3,  label : 'Em Espera' },
		UNDER_REVIEW : { value : 4,  label : 'Em Análise' },
		COMPLETE     : { value : 5,  label : 'Finalizada' },
		CANCELLED    : { value : 10, label : 'Cancelada' },
	},
	PRIORITY : {
		LOWEST  : { value : 1,  label : 'Mínima' },
		LOW     : { value : 4,  label : 'Baixa' },
		MEDIUM  : { value : 8,  label : 'Média' },
		HIGH    : { value : 12, label : 'Alta' },
		HIGHEST : { value : 16, label : 'Máxima' },
	},
};

export const TIME_OFF: {
  MEMBER_REASON: ReasonMap;
  DEPARTMENT_REASON: ReasonMap;
} = {
	MEMBER_REASON : {
		NONE         : { value : 0,  label : '' },
		MEDICAL      : { value : 1,  label : 'Razões Médicas' },
		PERSONAL     : { value : 2,  label : 'Razões Pessoais' },
		PROFESSIONAL : { value : 3,  label : 'Razões Profissionais' },
		VACATIONS    : { value : 4,  label : 'Férias' },
		OTHER        : { value : 10, label : 'Outro Motivo' },
	},
	DEPARTMENT_REASON : {
		NONE   : { value : 0,  label : '' },
		RECESS : { value : 1,  label : 'Recesso' },
		OTHER  : { value : 10, label : 'Outro Motivo' },
	},
};

export const BOOLEAN: {
  true: BooleanOption;
  false: BooleanOption;
} = {
	true  : { value : 1, label : 'Sim', bool : true },
	false : { value : 0, label : 'Não', bool : false }
};

export const ADMIN_ROLES: number[] = [
	USER.ROLE.COORDINATOR.value,
	USER.ROLE.DIRECTOR.value,
	USER.ROLE.VICE_PRESIDENT.value,
	USER.ROLE.PRESIDENT.value,
	USER.ROLE.SUPER_ADMIN.value,
];

// TODO Add somewhere else
export const NGO_NAME: string = 'Instituto Verdeluz';
export const INSTITUTE_CREATION_DATE: Dayjs = dayjs('2013-07-06T00:00:00');
