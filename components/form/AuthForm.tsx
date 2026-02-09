'use client';

import EmailField from './fields/EmailField';
import PasswordField from './fields/PasswordField';
import SubmitButton from './buttons/SubmitButton';
import { useActionState } from 'react';
import { signin } from '@/actions/auth-actions';
import ErrorMessage from './alerts/ErrorMessage';
import { useTranslations } from 'next-intl';
import PageHeader from '../account/PageHeader';

export default function AuthForm() {
	const [state, formAction] = useActionState(signin, { ok: true });
	const t = useTranslations();

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-white">
			<div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
				<PageHeader
					title={t('Form.Auth.title')}
					description={t('Form.Auth.description')}
				/>

				<form 
					className="mt-6 space-y-4"
					action={formAction}
					noValidate>
					<EmailField label={t('Model.User.Attributes.email.label')} />
					<PasswordField required={true} label={t('Model.User.Attributes.password.label')} />

					<ErrorMessage {...state} />
					<SubmitButton
						label={t('Form.Buttons.signIn')}
						loadingLabel={t('Form.Buttons.signingIn')}
						isFullWidth={true}
					/>
				</form>
			</div>
		</div>
	);
}
