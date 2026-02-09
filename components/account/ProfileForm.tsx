'use client';

import { useActionState, useEffect, useRef } from 'react';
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
import { updateProfile } from '@/actions/account-actions';
import ErrorMessage from '@/components/form/alerts/ErrorMessage';
import SuccessMessage from '@/components/form/alerts/SuccessMessage';
import { getStringValue, getNumberValue } from '@/lib/form-utils';

export default function ProfileForm() {
	const [state, formAction] = useActionState(updateProfile, { ok: true });
	const t = useTranslations();
	const user = useUser();
	const { SUPER_ADMIN, ...roleWithoutSuper } = USER.ROLE;
	const ROLE_OPTIONS = user.isSuperAdmin ? USER.ROLE : roleWithoutSuper;
	const formRef = useRef<HTMLFormElement | null>(null);
	const fields = state.fields;

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 's') {
				return;
			}

			event.preventDefault();
			if (formRef.current?.requestSubmit) {
				formRef.current.requestSubmit();
			} else {
				formRef.current?.submit();
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	return (
		<form 
			ref={formRef}
      className="mt-6 space-y-8"
      action={formAction}
      role="form"
      noValidate
    >
			{/* TODO Merge these components */}
			<SuccessMessage formState={state} />
			<ErrorMessage {...state} />

			{/* Basic Information */}
			<ProfileSection title={t('Form.Profile.Sections.basicInfo')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<InputField
						name="name"
						defaultValue={getStringValue(fields, 'name', user.name)}
						label={t('Model.User.Attributes.name.label')}
						required={true}
						error={fields?.name?.error}
					/>
					<InputField
						name="nickname"
						defaultValue={getStringValue(fields, 'nickname', user.nickname)}
						label={t('Model.User.Attributes.nickName.label')}
						error={fields?.nickname?.error}
						/>
					<CpfField
            name="cpf"
						defaultValue={getStringValue(fields, 'cpf', user.cpf)}
						label={t('Model.User.Attributes.cpf.label')}
						required={true}
						error={fields?.cpf?.error}
					/>
					<SelectField
						name="nationality"
						defaultValue={getNumberValue(fields, 'nationality', user.nationality)}
						label={t('Model.User.Attributes.nationality.label')}
						options={getDropDownOptions(USER.NATIONALITY)}
						required={true}
						error={fields?.nationality?.error}
					/>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<EmailField
						name="email"
						defaultValue={getStringValue(fields, 'email', user.email)}
						label={t('Model.User.Attributes.email.label')}
						required={true}
						error={fields?.email?.error}
					/>
					<CellphoneField
						name="cellphone"
						defaultValue={getStringValue(fields, 'cellphone', user.cellphone)}
						label={t('Model.User.Attributes.cellphone.label')}
						required={true}
						error={fields?.cellphone?.error}
					/>
					<HomePhoneField
						name="homephone"
						defaultValue={getStringValue(fields, 'homephone', user.homephone)}
						label={t('Model.User.Attributes.homephone.label')}
						error={fields?.homephone?.error}
					/>
					<DateField
						name="birthday"
						defaultValue={getStringValue(fields, 'birthday', user.birthday)}
						label={t('Model.User.Attributes.birthday.label')}
						required={true}
						error={fields?.birthday?.error}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Education and Profession */}
			<ProfileSection title={t('Form.Profile.Sections.educationAndProfession')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<InputField
						name="profession"
						defaultValue={getStringValue(fields, 'profession', user.profession)}
						label={t('Model.User.Attributes.profession.label')}
						error={fields?.profession?.error}
					/>
					<SelectField
						name="educationLevel"
						defaultValue={getNumberValue(fields, 'educationLevel', user.educationLevel)}
						label={t('Model.User.Attributes.educationLevel.label')}
						options={getDropDownOptions(USER.EDUCATION_LEVEL)}
						error={fields?.educationLevel?.error}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Social Identity */}
			<ProfileSection title={t('Form.Profile.Sections.socialIdentity')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<SelectField
						name="race"
						defaultValue={getNumberValue(fields, 'race', user.race)}
						label={t('Model.User.Attributes.race.label')}
						options={getDropDownOptions(USER.RACE)}
						error={fields?.race?.error}
					/>
					<SelectField
						name="gender"
						defaultValue={getNumberValue(fields, 'gender', user.gender)}
						label={t('Model.User.Attributes.gender.label')}
						options={getDropDownOptions(USER.GENDER)}
						error={fields?.gender?.error}
					/>
					<SelectField
						name="maritalStatus"
						defaultValue={getNumberValue(fields, 'maritalStatus', user.maritalStatus)}
						label={t('Model.User.Attributes.maritalStatus.label')}
						options={getDropDownOptions(USER.MARITAL_STATUS)}
						error={fields?.maritalStatus?.error}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Health and Safety */}
			<ProfileSection title={t('Form.Profile.Sections.healthAndSafety')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<UserDisabilityFieldSet
						values={{
							isPersonWithDisability: fields?.isPersonWithDisability?.value,
							disabilityType: fields?.disabilityType?.value,
						}}
						errors={{
							isPersonWithDisability: fields?.isPersonWithDisability?.error,
							disabilityType: fields?.disabilityType?.error,
						}}
					/>
					<InputField
						name="contactName"
						defaultValue={getStringValue(fields, 'contactName', user.contactName)}
						label={t('Model.User.Attributes.contactName.label')}
						error={fields?.contactName?.error}
					/>
					<GenericPhoneField
						name="contactPhone"
						defaultValue={getStringValue(fields, 'contactPhone', user.contactPhone)}
						label={t('Model.User.Attributes.contactPhone.label')}
						error={fields?.contactPhone?.error}
					/>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<TextAreaField
						name="dietaryRestrictions"
						defaultValue={getStringValue(fields, 'dietaryRestrictions', user.dietaryRestrictions)}
						label={t('Model.User.Attributes.dietaryRestrictions.label')}
						error={fields?.dietaryRestrictions?.error}
					/>
					<TextAreaField
						name="medicalConditions"
						defaultValue={getStringValue(fields, 'medicalConditions', user.medicalConditions)}
						label={t('Model.User.Attributes.medicalConditions.label')}
						error={fields?.medicalConditions?.error}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Address */}
			<ProfileSection title={t('Form.Profile.Sections.address')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<InputField
						name="address"
						defaultValue={getStringValue(fields, 'address', user.address)}
						label={t('Model.User.Attributes.address.label')}
						error={fields?.address?.error}
					/>
					<InputField
						name="neighborhood"
						defaultValue={getStringValue(fields, 'neighborhood', user.neighborhood)}
						label={t('Model.User.Attributes.neighborhood.label')}
						error={fields?.neighborhood?.error}
					/>
					<SelectField
						name="city"
						defaultValue={getNumberValue(fields, 'city', user.city)}
						label={t('Model.User.Attributes.city.label')}
						options={getDropDownOptions(USER.CITIES)}
						error={fields?.city?.error}
					/>
				</div>
			</ProfileSection>

			<hr className="border-zinc-200 dark:border-zinc-800" />

			{/* Organization */}
			<ProfileSection title={t('Form.Profile.Sections.organization')}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<SelectField
						name="role"
						defaultValue={getNumberValue(fields, 'role', user.role)}
						label={t('Model.User.Attributes.role.label')}
						disabled={!user.isAdmin}
						options={getDropDownOptions(ROLE_OPTIONS)}
						error={fields?.role?.error}
					/>
					<InputField
						name="department"
						defaultValue={getStringValue(fields, 'department', '')}
						disabled={!user.isAdmin}
						label={t('Model.User.Attributes.department.label')}
						error={fields?.department?.error}
					/>
					<DateField
						name="admissionDate"
						disabled={!user.isAdmin}
						defaultValue={getStringValue(fields, 'admissionDate', user.admissionDate)}
						label={t('Model.User.Attributes.admissionDate.label')}
						error={fields?.admissionDate?.error}
					/>
					<SelectField
						name="acceptsEmailNotification"
						defaultValue={getNumberValue(fields, 'acceptsEmailNotification',
							user.acceptsEmailNotification ? BOOLEAN.true.value : BOOLEAN.false.value
						)}
						label={t('Model.User.Attributes.acceptsEmailNotification.label')}
						options={getDropDownOptions(BOOLEAN)}
						error={fields?.acceptsEmailNotification?.error}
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
