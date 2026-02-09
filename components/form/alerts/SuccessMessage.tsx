import { useEffect, useState } from 'react';
import type { Response } from '@/components/form/types';
import { useTranslations } from 'next-intl';

type SuccessMessageProps = {
	formState?: Response;
};

export default function SuccessMessage({ formState }: SuccessMessageProps) {
	const [message, setMessage] = useState<string | undefined>(undefined);
	const [successCount, setSuccessCount] = useState(0);
	const t = useTranslations('Form');

	useEffect(() => {
		if (formState?.ok && formState.message) {
			setMessage(formState.message);
			setSuccessCount((current) => current + 1);
			return;
		}

		if (formState && !formState.ok) {
			setMessage(undefined);
		}
	}, [formState]);

	useEffect(() => {
		if (!message) return;
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	}, [successCount, message]);

	if (!message) return null;

	return (
		<div className="flex items-start justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
			<span>{message}</span>
			<button
				type="button"
				className="rounded px-1 text-emerald-700 hover:text-emerald-900 dark:text-emerald-200 dark:hover:text-emerald-50"
				aria-label={t('Aria.closeMessage')}
				onClick={() => setMessage(undefined)}
			>
				×
			</button>
		</div>
	);
}
