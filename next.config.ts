import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const BUCKET_URL = process.env.AWS_BUCKET_URL;
const BUCKET_HOSTNAME = BUCKET_URL ?
	new URL(BUCKET_URL).hostname :
	'canopus-br.s3.us-east-1.amazonaws.com';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: BUCKET_HOSTNAME,
				port: '',
				pathname: '/**',
			},
		],
	},
	// TODO Whats does it do?
	serverExternalPackages: ['sqlite3', 'sequelize', 'sequelize-typescript'],
};

const withNextIntl = createNextIntlPlugin('./request.ts');

export default withNextIntl(nextConfig);
