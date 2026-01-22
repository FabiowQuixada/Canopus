'use client';

type PageHeaderProps = {
	title: string;
	description: string;
};

export default function PageHeader({ title, description }: PageHeaderProps) {
	return (
		<div className="space-y-2 text-center">
			<h1 className="text-2xl font-semibold tracking-tight">
				{title}
			</h1>
			<p className="text-sm text-zinc-500 dark:text-zinc-400">
				{description}
			</p>
		</div>
	);
}
