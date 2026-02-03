export const getFormattedHomePhone = (phoneNumber: string): string => {
	return phoneNumber
		.replace(/\D/g, '')
		.slice(0, 10)
		.replace(/(\d{2})(\d)/, '($1) $2')
		.replace(/(\d{2}\)) (\d{4})(\d)/, '$1 $2-$3');
};

export const getFormattedCellphone = (phoneNumber: string): string => {
	return phoneNumber
		.replace(/\D/g, '')
		.slice(0, 11)
		.replace(/(\d{2})(\d)/, '($1) $2')
		.replace(/(\d{2}\)) (\d)(\d{1,4})(\d{0,4})/, (_match, p1, p2, p3, p4) => {
			return p4 ? `${p1} ${p2} ${p3}-${p4}` : `${p1} ${p2} ${p3}`;
		});
};

export const isValidEmail = (email: string): boolean => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}