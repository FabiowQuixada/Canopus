import '../../globals.css';
import Header from '@/components/header/Header';
import { UserDTO } from '@/types/user';
import { getModel } from '@/lib/database';

export function generateStaticParams() {
	// return [{ locale: 'pt-BR' }, { locale: 'en' }];
	return [{ locale: 'pt-BR' }];
}

export default async function AuthUserLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const User = await getModel('User');
	const dbUser = await User.findByPk(1);
	// TODO Get from session;
	const user: UserDTO = await dbUser.toDto();

	return (
		<>
			<Header user={user} />
			{children}
		</>
	);
}
