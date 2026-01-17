import '../../globals.css';
import Header from '@/components/header/Header';
import { UserDTO } from '@/types/user';

export function generateStaticParams() {
	// return [{ locale: 'pt-BR' }, { locale: 'en' }];
	return [{ locale: 'pt-BR' }];
}

// TODO Temporarily Use real user data;
const user: UserDTO = {
	id: 1,
	name: 'João Silva',
	nickname: 'João',
	email: 'joao.silva@example.com',
	avatar: null,
	cpf: '123.456.789-00',
	cellphone: '(11) 98765-4321',
	homephone: '(11) 3456-7890',
	birthday: '1990-01-15',
	isEnabled: true,
	isCoordinator: true,
	initials: 'JS',
};

export default function AuthUserLayout({
	children,
}: Readonly<{
  children: React.ReactNode;
}>) {
	return (
		<>
			<Header user={user} />
			{children}
		</>
	);
}
