import AuthForm from '@/components/form/AuthForm';
import { redirect } from '@/navigation';

export default function Home() {
	// TODO Use sessiion data;
	const isUserAuthenticated: Boolean = true;

	if (isUserAuthenticated) {
		// TODO Locale
        redirect({ 
			href: '/account',
			locale: 'pt-BR'
		});
    }

	return <AuthForm />;
}
