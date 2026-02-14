'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import SubmitButton from '@/components/form/buttons/SubmitButton';
import { FormFieldsProvider } from '@/components/form/FormFieldsProvider';
import ModelInputField from '@/components/form/fields/ModelInputField';
import ModelEmailField from '@/components/form/fields/ModelEmailField';
import ModelCpfField from '@/components/form/fields/ModelCpfField';
import ModelCellphoneField from '@/components/form/fields/ModelCellphoneField';
import ModelHomePhoneField from '@/components/form/fields/ModelHomePhoneField';
import ModelGenericPhoneField from '@/components/form/fields/ModelGenericPhoneField';
import ModelDateField from '@/components/form/fields/ModelDateField';
import ModelSelectField from '@/components/form/fields/ModelSelectField';
import ModelTextAreaField from '@/components/form/fields/ModelTextAreaField';
import ModelBooleanField from '@/components/form/fields/ModelBooleanField';
import { USER, getDropDownOptions } from '@/lib/constants';
import ProfileSection from './ProfileSection';
import UserDisabilityFieldSet from '@/components/form/fields/UserDisabilityFieldSet';
import { useUser } from '@/components/providers/UserProvider';
import { updateProfile } from '@/actions/account-actions';
import ErrorMessage from '@/components/form/alerts/ErrorMessage';
import SuccessMessage from '@/components/form/alerts/SuccessMessage';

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

			<FormFieldsProvider model={user} fields={fields}>
				{/* Basic Information */}
				<ProfileSection title={t('Form.Profile.Sections.basicInfo')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelInputField attr="name" />
						<ModelInputField attr="nickname" />
						<ModelCpfField attr="cpf" />
						<ModelSelectField attr="nationality" options={getDropDownOptions(USER.NATIONALITY)}/>
					</div>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelEmailField attr="email" />
						<ModelCellphoneField attr="cellphone" />
						<ModelHomePhoneField attr="homephone" />
						<ModelDateField attr="birthday" />
					</div>
				</ProfileSection>

				<hr className="border-zinc-200 dark:border-zinc-800" />

				{/* Education and Profession */}
				<ProfileSection title={t('Form.Profile.Sections.educationAndProfession')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelInputField attr="profession" />
						<ModelSelectField attr="educationLevel"
							options={getDropDownOptions(USER.EDUCATION_LEVEL)}/>
					</div>
				</ProfileSection>

				<hr className="border-zinc-200 dark:border-zinc-800" />

				{/* Social Identity */}
				<ProfileSection title={t('Form.Profile.Sections.socialIdentity')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelSelectField attr="race" options={getDropDownOptions(USER.RACE)} />
						<ModelSelectField attr="gender" options={getDropDownOptions(USER.GENDER)} />
						<ModelSelectField attr="maritalStatus" options={getDropDownOptions(USER.MARITAL_STATUS)} />
					</div>
				</ProfileSection>

				<hr className="border-zinc-200 dark:border-zinc-800" />

				{/* Health and Safety */}
				<ProfileSection title={t('Form.Profile.Sections.healthAndSafety')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<UserDisabilityFieldSet />
						<ModelInputField attr="contactName"	/>
						<ModelGenericPhoneField attr="contactPhone" />
					</div>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<ModelTextAreaField	attr="dietaryRestrictions" />
						<ModelTextAreaField attr="medicalConditions" />
					</div>
				</ProfileSection>

				<hr className="border-zinc-200 dark:border-zinc-800" />

				{/* Address */}
				<ProfileSection title={t('Form.Profile.Sections.address')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelInputField attr="address"	/>
						<ModelInputField attr="neighborhood" />
						<ModelSelectField attr="city" options={getDropDownOptions(USER.CITIES)}	/>
					</div>
				</ProfileSection>

				<hr className="border-zinc-200 dark:border-zinc-800" />

				{/* Organization */}
				<ProfileSection title={t('Form.Profile.Sections.organization')}>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<ModelSelectField attr="role" 
							disabled={!user.isAdmin}
							options={getDropDownOptions(ROLE_OPTIONS)}
						/>
						<ModelInputField attr="departmentId" disabled={!user.isAdmin} />
						<ModelDateField attr="admissionDate" disabled={!user.isAdmin}	/>
						<ModelBooleanField attr="acceptsEmailNotification" />
					</div>
				</ProfileSection>
			</FormFieldsProvider>

			<SubmitButton
				label={t('Form.Buttons.save')}
				loadingLabel={t('Form.Buttons.saving')}
			/>
		</form>
	);
}
