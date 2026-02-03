import { useTranslations } from 'next-intl';
import PageHeader from '@/components/account/PageHeader';
import ProfileForm from '@/components/account/ProfileForm';

export default function EditProfile() {
	const t = useTranslations();

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-white">
			<div className="w-full max-w-6xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
				<PageHeader
					title={t('Form.Profile.title')}
					description={t('Form.Profile.description')}
				/>

				<ProfileForm />
			</div>
		</div>
	);
}
