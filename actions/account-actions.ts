'use server';

import { Response } from '@/components/form/types';
import { getModel } from '@/lib/database';
import { getFormData } from '@/lib/form-utils';
import { getAuthenticatedUser } from '@/lib/session';
import { toDate } from '@/lib/date-utils';

// TODO Translate this file

const PROFILE_FORM_FIELDS = {
	string: [
		'name', 'nickname', 'cpf', 'email', 'cellphone',
		'homephone', 'profession', 'address', 'neighborhood',
		'contactName', 'contactPhone', 'dietaryRestrictions',
		'medicalConditions',
	],
	number: [
		'nationality', 'educationLevel', 'role', 'race',
		'gender', 'maritalStatus', 'city', 'disabilityType'
	],
	date: [
		'birthday', 'admissionDate'
	],
	boolean: [
		'acceptsEmailNotification', 'acceptsWhatsappNotification',
		'isPersonWithDisability'
	]
};

export async function updateProfile(_state: Response, formData: FormData): Promise<Response> {
	const flatFields = Object
		.values(PROFILE_FORM_FIELDS)
		.flat() as string[];

	try {
		const auth = await getAuthenticatedUser();
		const authUserId = auth?.user?.get('id') as number | undefined;

    // TODO: Admins should be allowed to edit other users's data
		if (!authUserId) {
			return { ok: false, error: 'Unauthorized' };
		}

		const User = await getModel('User');
		const user = await User.findByPk(authUserId);
		if (!user) {
			return { ok: false, error: 'User not found' };
		}

		const updates: Record<string, unknown> = {};

		for (const field of PROFILE_FORM_FIELDS.date) {
				updates[field] = toDate(formData.get(field) as string);
		}

		for (const field of PROFILE_FORM_FIELDS.string) {
			updates[field] = formData.get(field);
		}
	
		for (const field of PROFILE_FORM_FIELDS.boolean) {
			updates[field] = formData.get(field) === 'true';
		}

		for (const field of PROFILE_FORM_FIELDS.number) {
			if (formData.get(field)) {
				updates[field] = Number(formData.get(field));
			} else {
				updates[field] = null;
			}
		}

		await user.update(updates, { validate: true });
		const form = getFormData(formData, flatFields);

		return { 
			ok: true,
			message: 'Data successfully saved',
			fields: form.fields
		};
	} catch (error) {
		const form = getFormData(formData, flatFields, error);

		if (form.hasErrors) {
			return { 
        ok: false, 
        error: 'Please fix the highlighted fields', 
        fields: form.fields
      };
		}

		console.error('Update profile error:', error);

		return { 
      ok: false, 
      error: 'An error occurred while saving the profile',
      fields: form.fields
    };
	}
}