'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import SubmitButton from '@/components/form/buttons/SubmitButton';
import InputField from '@/components/form/fields/InputField';
import EmailField from '@/components/form/fields/EmailField';
import CpfField from '@/components/form/fields/CpfField';
import CellphoneField from '@/components/form/fields/CellphoneField';
import HomePhoneField from '@/components/form/fields/HomePhoneField';
import GenericPhoneField from '@/components/form/fields/GenericPhoneField';
import DateField from '@/components/form/fields/DateField';
import SelectField from '@/components/form/fields/SelectField';
import TextAreaField from '@/components/form/fields/TextAreaField';
import { USER, BOOLEAN, getDropDownOptions } from '@/lib/constants';
import ProfileSection from './ProfileSection';
import UserDisabilityFieldSet from '../form/fields/UserDisabilityFieldSet';
import { useUser } from '@/components/providers/UserProvider';

export default function ProfileForm() {
	const [_state, formAction] = useActionState(async () => ({ ok: true }), { ok: true });
	const t = useTranslations();
	const user = useUser();
	const { SUPER_ADMIN, ...roleWithoutSuper } = USER.ROLE;
	const ROLE_OPTIONS = user.isSuperAdmin ? USER.ROLE : roleWithoutSuper;

	return (
		<form 
      className="mt-6 space-y-8"
      action={formAction}
      role="form"
      noValidate
    >
			{/* Basic Information */}
			<ProfileSection title={t('Form.Profile.Sections.basicInfo')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<InputField
						name="name"
						label={t('Form.Fields.name.label')}
						required={true}
					/>
					<InputField
						name="nickName"
						label={t('Form.Fields.nickName.label')}
					/>
					<CpfField
            name="cpf"
						label={t('Form.Fields.cpf.label')}
						required={true}
					/>
					<SelectField
						name="nationality"
						label={t('Form.Fields.nationality.label')}
						options={getDropDownOptions(USER.NATIONALITY)}
						required={true}
					/>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<EmailField
						name="email"
						label={t('Form.Fields.email.label')}
						required={true}
					/>
					<CellphoneField
						name="cellphone"
						label={t('Form.Fields.cellphone.label')}
						required={true}
					/>
					<HomePhoneField
						name="homephone"
						label={t('Form.Fields.homephone.label')}
					/>
					<DateField
						name="birthday"
						label={t('Form.Fields.birthday.label')}
						required={true}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Education and Profession */}
			<ProfileSection title={t('Form.Profile.Sections.educationAndProfession')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<SelectField
						name="role"
						label={t('Form.Fields.role.label')}
						options={getDropDownOptions(USER.ROLE)}
					/>
					<SelectField
						name="maritalStatus"
						label={t('Form.Fields.maritalStatus.label')}
						options={getDropDownOptions(USER.MARITAL_STATUS)}
					/>
					<SelectField
						name="educationLevel"
						label={t('Form.Fields.educationLevel.label')}
						options={getDropDownOptions(USER.EDUCATION_LEVEL)}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Social Identity */}
			<ProfileSection title={t('Form.Profile.Sections.socialIdentity')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<SelectField
						name="race"
						label={t('Form.Fields.race.label')}
						options={getDropDownOptions(USER.RACE)}
					/>
					<SelectField
						name="gender"
						label={t('Form.Fields.gender.label')}
						options={getDropDownOptions(USER.GENDER)}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Health and Safety */}
			<ProfileSection title={t('Form.Profile.Sections.healthAndSafety')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<UserDisabilityFieldSet />
					<InputField
						name="contactName"
						label={t('Form.Fields.contactName.label')}
					/>
					<GenericPhoneField
						name="contactPhone"
						label={t('Form.Fields.contactPhone.label')}
					/>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<TextAreaField
						name="dietaryRestrictions"
						label={t('Form.Fields.dietaryRestrictions.label')}
					/>
					<TextAreaField
						name="medicalConditions"
						label={t('Form.Fields.medicalConditions.label')}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Address */}
			<ProfileSection title={t('Form.Profile.Sections.address')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<InputField
						name="address"
						label={t('Form.Fields.address.label')}
					/>
					<InputField
						name="neighborhood"
						label={t('Form.Fields.neighborhood.label')}
					/>
					<InputField
						name="city"
						label={t('Form.Fields.city.label')}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Organization */}
			<ProfileSection title={t('Form.Profile.Sections.organization')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<SelectField
						name="role"
						label={t('Form.Fields.role.label')}
						disabled={!user.isAdmin}
						options={getDropDownOptions(ROLE_OPTIONS)}
					/>
					<InputField
						name="department"
						disabled={!user.isAdmin}
						label={t('Form.Fields.department.label')}
					/>
					<DateField
						name="admissionDate"
						label={t('Form.Fields.admissionDate.label')}
					/>
					<SelectField
						name="acceptsEmailNotification"
						label={t('Form.Fields.acceptsEmailNotification.label')}
						options={getDropDownOptions(BOOLEAN)}
					/>
				</div>
			</ProfileSection>

			<SubmitButton
				label={t('Form.Buttons.save')}
				loadingLabel={t('Form.Buttons.saving')}
			/>
		</form>
	);
}
