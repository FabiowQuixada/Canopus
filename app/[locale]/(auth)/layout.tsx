import '../../globals.css';
import Header from '@/components/header/Header';
import { UserProvider } from '@/components/providers/UserProvider';
import { getAuthenticatedUser } from '@/lib/session';
import { redirect } from '@/navigation';
import { User } from '@/models/user.model';

export function generateStaticParams() {
	// return [{ locale: 'pt-BR' }, { locale: 'en' }];
	return [{ locale: 'pt-BR' }];
}

export default async function AuthUserLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const auth = await getAuthenticatedUser();

	if (!auth?.user) {
		redirect({
			href: '/',
			// TODO Locale
			locale: 'pt-BR',
		});
	}

	// TODO Check if "!" is safe here;
	const user = await (auth!.user as User).toDto();

	return (
		<UserProvider user={user}>
			<Header />
			{children}
		</UserProvider>
	);
}
