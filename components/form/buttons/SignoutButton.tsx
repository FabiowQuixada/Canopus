'use client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { signout } from '@/actions/auth-actions';
import { useTranslations } from 'next-intl';

export default function SignoutButton() {
	const [_pending, startTransition] = useTransition();
	const router = useRouter();
	const t = useTranslations();

	const onClick = () => {
		startTransition(async () => {
			const res = await signout();
			if (res.ok) {
				router.push('/');
				router.refresh();
			}
		})
	};

	return <button
		className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-700"
		onClick={onClick}
	>
		{t('Header.Menu.signout')}
	</button>
}