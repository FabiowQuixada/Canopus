import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

// TODO Study this file
// TODO Translate this file

// Type definitions
interface SelectOption {
  value: number;
  toString: () => string;
}

interface BooleanOption extends SelectOption {
  bool: boolean;
}

type Regex = Record<string, RegExp>;
type SelectMap = Record<string, SelectOption>;
type StatusMap = Record<string, SelectOption>;
type ReasonMap = Record<string, SelectOption>;

export const REGEX: Regex = {
    // TODO Make correct phone REGEXes and allow empty values
    GENERIC_PHONE : /^\([1-9]{2}\) (?:[2-8]|9 [0-9])[0-9]{3}\-[0-9]{4}$|^$/gm,
    CELLPHONE     : /^\([1-9]{2}\) (?:[2-8]|9 [0-9])[0-9]{3}\-[0-9]{4}$|^$/gm,
    HOME_PHONE    : /^\([1-9]{2}\) (?:[2-8]|9 [0-9])[0-9]{3}\-[0-9]{4}$|^$/gm,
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
        NONE        : { value : 0, toString : () => '' },
        BRASILEIRO  : { value : 1, toString : () => 'Brasileiro(a)' },
        ESTRANGEIRO : { value : 2, toString : () => 'Estrangeiro(a)' },
    },
    MARITAL_STATUS : {
        NONE                   : { value : 0, toString : () => '' },
        SOLTEIRO               : { value : 1, toString : () => 'Solteiro(a)' },
        CASADO                 : { value : 2, toString : () => 'Casado(a)' },
        SEPARADO_JUDICIALMENTE : { value : 3, toString : () => 'Separado(a) judicialmente' },
        DIVORCIADO             : { value : 4, toString : () => 'Divorciado(a)' },
        VIUVO                  : { value : 5, toString : () => 'Viúvo(a)' }
    },
    EDUCATION_LEVEL : {
        NONE          : { value : 0, toString : () => '' },
        EM_INCOMPLETO : { value : 1, toString : () => 'Ensino Médio Incompleto' },
        EM_COMPLETO   : { value : 2, toString : () => 'Ensino Médio Completo' },
        ES_INCOMPLETO : { value : 3, toString : () => 'Ensino Superior Incompleto' },
        ES_COMPLETO   : { value : 4, toString : () => 'Ensino Superior Completo' },
        MS_INCOMPLETO : { value : 5, toString : () => 'Mestrado Incompleto' },
        MS_COMPLETO   : { value : 6, toString : () => 'Mestrado Completo' },
        DT_INCOMPLETO : { value : 7, toString : () => 'Doutorado Incompleto' },
        DT_COMPLETO   : { value : 8, toString : () => 'Doutorado Completo' },
    },
    ROLE : {
        NONE           : { value : 0, toString  : () => '' },
        VOLUNTEER      : { value : 1, toString  : () => 'Voluntário(a)' },
        COORDINATOR    : { value : 2, toString  : () => 'Coordenador(a)' },
        ASSOCIATE      : { value : 3, toString  : () => 'Associado(a)' },
        DIRECTOR       : { value : 4, toString  : () => 'Diretor(a)' },
        VICE_PRESIDENT : { value : 5, toString  : () => 'Vice-Presidente' },
        PRESIDENT      : { value : 6, toString  : () => 'Presidente' },
        SUPER_ADMIN    : { value : 50, toString : () => 'Super Admin' },
    },
    DISABILITY_TYPE : {
        NONE      : { value : 0, toString : () => '' },
        AUDITIVA  : { value : 1, toString : () => 'Auditiva' },
        VISUAL    : { value : 2, toString : () => 'Visual' },
        FISICA    : { value : 3, toString : () => 'Física' },
        PSIQUICA  : { value : 4, toString : () => 'Psíquica (ou Mental)' },
        REUMATICA : { value : 5, toString : () => 'Reumática' },
    },
    RACE : {
        NONE     : { value : 0, toString : () => '' },
        AMARELA  : { value : 1, toString : () => 'Amarela' },
        BRANCA   : { value : 2, toString : () => 'Branca' },
        INDIGENA : { value : 3, toString : () => 'Indígena' },
        PARDA    : { value : 4, toString : () => 'Parda' },
        PRETA    : { value : 5, toString : () => 'Preta' },
    },
    GENDER : {
        NONE         : { value : 0, toString : () => '' },
        AGENERO      : { value : 1, toString : () => 'Agênero' },
        FLUIDO       : { value : 2, toString : () => 'Gênero Fluido' },
        N_BINARIE    : { value : 3, toString : () => 'Não-Binárie' },
        HOMEM_CIS    : { value : 4, toString : () => 'Homem Cisgênero' },
        HOMEM_TRANS  : { value : 5, toString : () => 'Homem Transgênero' },
        MULHER_CIS   : { value : 6, toString : () => 'Mulher Cisgênero' },
        MULHER_TRANS : { value : 7, toString : () => 'Mulher Transgênero' },
        TRAVESTI     : { value : 8, toString : () => 'Travesti' },
    },
    CITIES : {
        NONE      : { value : 0, toString : () => '' },
        FORTALEZA : { value : 1, toString : () => 'Fortaleza' },
        MARACANAU : { value : 2, toString : () => 'Maracanaú' },
        AQUIRAZ   : { value : 3, toString : () => 'Aquiraz' },
        EUSEBIO   : { value : 4, toString : () => 'Eusébio' },
        OUTRA     : { value : 5, toString : () => 'Outro' }
    },
    BLOOD_TYPE : {
        NONE     : { value : 0, toString : () => '' },
        A_PLUS   : { value : 1, toString : () => 'A+' },
        A_MINUS  : { value : 2, toString : () => 'A-' },
        B_PLUS   : { value : 3, toString : () => 'B+' },
        B_MINUS  : { value : 4, toString : () => 'B-' },
        AB_PLUS  : { value : 5, toString : () => 'AB+' },
        AB_MINUS : { value : 6, toString : () => 'AB-' },
        O_PLUS   : { value : 7, toString : () => 'O+' },
        O_MINUS  : { value : 8, toString : () => 'O-' },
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
        NONE       : { value : 0, toString : () => '' },
        SECTOR     : { value : 1, toString : () => 'Setor' },
        PROGRAM    : { value : 2, toString : () => 'Programa' },
        SUBPROGRAM : { value : 3, toString : () => 'Subprograma' },
    }
};

export const TASK: {
  STATUS: StatusMap;
  PRIORITY: StatusMap;
} = {
    STATUS : {
        OPEN         : { value : 1,  toString : () => 'Em Aberto' },
        IN_PROGRESS  : { value : 2,  toString : () => 'Em Progresso' },
        ON_HOLD      : { value : 3,  toString : () => 'Em Espera' },
        UNDER_REVIEW : { value : 4,  toString : () => 'Em Análise' },
        COMPLETE     : { value : 5,  toString : () => 'Finalizada' },
        CANCELLED    : { value : 10, toString : () => 'Cancelada' },
    },
    PRIORITY : {
        LOWEST  : { value : 1,  toString : () => 'Mínima' },
        LOW     : { value : 4,  toString : () => 'Baixa' },
        MEDIUM  : { value : 8,  toString : () => 'Média' },
        HIGH    : { value : 12, toString : () => 'Alta' },
        HIGHEST : { value : 16, toString : () => 'Máxima' },
    },
};

export const TIME_OFF: {
  MEMBER_REASON: ReasonMap;
  DEPARTMENT_REASON: ReasonMap;
} = {
    MEMBER_REASON : {
        NONE         : { value : 0,  toString : () => '' },
        MEDICAL      : { value : 1,  toString : () => 'Razões Médicas' },
        PERSONAL     : { value : 2,  toString : () => 'Razões Pessoais' },
        PROFESSIONAL : { value : 3,  toString : () => 'Razões Profissionais' },
        VACATIONS    : { value : 4,  toString : () => 'Férias' },
        OTHER        : { value : 10, toString : () => 'Outro Motivo' },
    },
    DEPARTMENT_REASON : {
        NONE   : { value : 0,  toString : () => '' },
        RECESS : { value : 1,  toString : () => 'Recesso' },
        OTHER  : { value : 10, toString : () => 'Outro Motivo' },
    },
};

export const BOOLEAN: {
  true: BooleanOption;
  false: BooleanOption;
} = {
    true  : { value : 1, toString : () => 'Sim', bool : true },
    false : { value : 0, toString : () => 'Não', bool : false }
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
