import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

async function getMessages(locale: string) {
	const [dashboard, header, form, user] = await Promise.all([
		import(`./messages/${locale}/dashboard.json`).then(m => m.default),
		import(`./messages/${locale}/header.json`).then(m => m.default),
		import(`./messages/${locale}/form.json`).then(m => m.default),
		import(`./messages/${locale}/model/user.json`).then(m => m.default),
	]);

	return { ...dashboard, ...header, ...form, ...user };
}

export default getRequestConfig(async ({ requestLocale }) => {
	const requested = await requestLocale;
	const locale = hasLocale(routing.locales, requested)
		? requested
		: routing.defaultLocale;

	return {
		locale,
		messages: await getMessages(locale)
	};
});
