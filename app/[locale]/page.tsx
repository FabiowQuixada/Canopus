import AuthForm from '@/components/form/AuthForm';
import { getAuthenticatedUser } from '@/lib/session';
import { redirect } from '@/navigation';

export default async function Home() {
	const auth = await getAuthenticatedUser();

	if (auth?.user) {
		redirect({
			href: '/account',
			// TODO Locale
			locale: 'pt-BR',
		});
	}

	return <AuthForm />;
}
