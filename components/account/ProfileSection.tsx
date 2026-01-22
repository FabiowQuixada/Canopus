'use client';

type ProfileSectionProps = {
	title?: string;
	children: React.ReactNode;
};

export default function ProfileSection({ title, children }: ProfileSectionProps) {
	return (
		<section>
			{title &&
				<h2 className="mb-4 text-lg font-semibold">
					{title}
				</h2>
			}
			<div className="space-y-4">
				{children}
			</div>
		</section>
	);
}
