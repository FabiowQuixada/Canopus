import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { IntlProvider } from 'use-intl';
import { RenderResult } from '@testing-library/react';
import ProfileForm from './ProfileForm';
import { UserProvider } from '../providers/UserProvider';
import { createUser } from '@/__tests__/factories/userFactory';

// TODO Check if there is a simpler way;
function renderWithIntl(component: React.ReactElement): RenderResult {
	const messages = {
		Form: {
			Profile: {
				Sections: {
					basicInfo: 'Form.Profile.Sections.basicInfo',
					educationAndProfession: 'Form.Profile.Sections.educationAndProfession',
					socialIdentity: 'Form.Profile.Sections.socialIdentity',
					healthAndSafety: 'Form.Profile.Sections.healthAndSafety',
					organization: 'Form.Profile.Sections.organization',
					address: 'Form.Profile.Sections.address',
				},
			},
			Fields: {
				name: { label: 'Form.Fields.name.label' },
				nickName: { label: 'Form.Fields.nickName.label' },
				cpf: { 
					label: 'Form.Fields.cpf.label', 
					placeholder: 'Form.Fields.cpf.placeholder',
					errors: { invalid: 'Form.Fields.cpf.errors.invalid' }
				},
				nationality: { label: 'Form.Fields.nationality.label' },
				email: { label: 'Form.Fields.email.label' },
				cellphone: { label: 'Form.Fields.cellphone.label', placeholder: 'Form.Fields.cellphone.placeholder' },
				homephone: { label: 'Form.Fields.homephone.label', placeholder: 'Form.Fields.homephone.placeholder' },
				birthday: { label: 'Form.Fields.birthday.label' },
				role: { label: 'Form.Fields.role.label' },
				maritalStatus: { label: 'Form.Fields.maritalStatus.label' },
				educationLevel: { label: 'Form.Fields.educationLevel.label' },
				race: { label: 'Form.Fields.race.label' },
				gender: { label: 'Form.Fields.gender.label' },
				isPersonWithDisability: { label: 'Form.Fields.isPersonWithDisability.label' },
				disabilityType: { label: 'Form.Fields.disabilityType.label' },
				contactName: { label: 'Form.Fields.contactName.label' },
				contactPhone: { label: 'Form.Fields.contactPhone.label' },
				dietaryRestrictions: { label: 'Form.Fields.dietaryRestrictions.label' },
				medicalConditions: { label: 'Form.Fields.medicalConditions.label' },
				departmentId: { label: 'Form.Fields.departmentId.label' },
				admissionDate: { label: 'Form.Fields.admissionDate.label' },
				acceptsEmailNotification: { label: 'Form.Fields.acceptsEmailNotification.label' },
				address: { label: 'Form.Fields.address.label' },
				neighborhood: { label: 'Form.Fields.neighborhood.label' },
				city: { label: 'Form.Fields.city.label' },
				Common: {
					select: 'Form.Fields.Common.select',
				},
			},
			Buttons: {
				save: 'Form.Buttons.save',
				saving: 'Form.Buttons.saving',
			},
		},
	};

	return render(
		<IntlProvider locale="pt-BR" messages={messages}>
			{component}
		</IntlProvider>
	);
}

describe('ProfileForm Component', () => {
	const user = createUser();

	it('renders form element', () => {
		renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
		const form = screen.getByRole('form');
		expect(form).toBeInTheDocument();
	});

	it('form has action and noValidate attributes', () => {
		renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
		const form = screen.getByRole('form');
		expect(form).toHaveAttribute('action');
		expect(form).toHaveAttribute('novalidate');
	});

	describe('Basic Information Section', () => {
		it('renders Basic Information section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.basicInfo')).toBeInTheDocument();
		});

		it('renders Name field as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const nameInput = document.querySelector('input[name="name"]') as HTMLInputElement;
			expect(nameInput).toBeInTheDocument();
			expect(nameInput).toBeRequired();
		});

		it('renders Nickname field as optional', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const nicknameInput = document.querySelector('input[name="nickName"]') as HTMLInputElement;
			expect(nicknameInput).toBeInTheDocument();
			expect(nicknameInput).not.toBeRequired();
		});

		it('renders CPF field as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const cpfInput = document.querySelector('input[name="cpf"]') as HTMLInputElement;
			expect(cpfInput).toBeInTheDocument();
			expect(cpfInput).toBeRequired();
		});

		it('renders Nationality select as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="nationality"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
			expect(select).toBeRequired();
		});

		it('renders Email field as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const emailInput = document.querySelector('input[name="email"]') as HTMLInputElement;
			expect(emailInput).toBeInTheDocument();
			expect(emailInput).toBeRequired();
		});

		it('renders Cellphone field as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const cellphoneInput = document.querySelector('input[name="cellphone"]') as HTMLInputElement;
			expect(cellphoneInput).toBeInTheDocument();
			expect(cellphoneInput).toBeRequired();
		});

		it('renders Home Phone field as optional', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const homePhoneInput = document.querySelector('input[name="homephone"]') as HTMLInputElement;
			expect(homePhoneInput).toBeInTheDocument();
			expect(homePhoneInput).not.toBeRequired();
		});

		it('renders Birthday field as required', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const birthdayInput = document.querySelector('input[name="birthday"]') as HTMLInputElement;
			expect(birthdayInput).toBeInTheDocument();
			expect(birthdayInput).toBeRequired();
		});
	});

	describe('Education and Profession Section', () => {
		it('renders Education and Profession section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.educationAndProfession')).toBeInTheDocument();
		});

		it('renders Role select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const roleSelects = document.querySelectorAll('select[name="role"]');
			expect(roleSelects.length).toBeGreaterThanOrEqual(1);
		});

		it('renders Marital Status select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="maritalStatus"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});

		it('renders Education Level select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="educationLevel"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});
	});

	describe('Social Identity Section', () => {
		it('renders Social Identity section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.socialIdentity')).toBeInTheDocument();
		});

		it('renders Race select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="race"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});

		it('renders Gender select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
	
			const select = document.querySelector('select[name="gender"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});
	});

	describe('Health and Safety Section', () => {
		it('renders Health and Safety section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.healthAndSafety')).toBeInTheDocument();
		});

		it('renders isPersonWithDisability select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="isPersonWithDisability"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});

		it('renders Disability Type select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="disabilityType"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});

		it('renders Contact Name field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="contactName"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders Contact Phone field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="contactPhone"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders Dietary Restrictions textarea field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const textarea = document.querySelector('textarea[name="dietaryRestrictions"]') as HTMLTextAreaElement;
			expect(textarea).toBeInTheDocument();
		});

		it('renders Medical Conditions textarea field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const textarea = document.querySelector('textarea[name="medicalConditions"]') as HTMLTextAreaElement;
			expect(textarea).toBeInTheDocument();
		});
	});

	describe('Organization Section', () => {
		it('renders Organization section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.organization')).toBeInTheDocument();
		});

		it('renders Department field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="departmentId"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders Admission Date field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="admissionDate"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders Accept Email Notification select field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="acceptsEmailNotification"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});
	});

	describe('Address Section', () => {
		it('renders Address section', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.address')).toBeInTheDocument();
		});

		it('renders Address field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="address"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders Neighborhood field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const input = document.querySelector('input[name="neighborhood"]') as HTMLInputElement;
			expect(input).toBeInTheDocument();
		});

		it('renders City field', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const select = document.querySelector('select[name="city"]') as HTMLSelectElement;
			expect(select).toBeInTheDocument();
		});
	});

	describe('Submit Button', () => {
		it('renders submit button', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const button = document.querySelector('button[type="submit"]');
			expect(button).toBeInTheDocument();
		});

		it('submit button has correct type', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const button = document.querySelector('button[type="submit"]') as HTMLButtonElement;
			expect(button.type).toBe('submit');
		});
	});

	describe('Form Structure', () => {
		it('renders all section dividers', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const dividers = document.querySelectorAll('form hr');
			expect(dividers.length).toBe(5);
		});

		it('renders all sections', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			expect(screen.getByText('Form.Profile.Sections.basicInfo')).toBeInTheDocument();
			expect(screen.getByText('Form.Profile.Sections.educationAndProfession')).toBeInTheDocument();
			expect(screen.getByText('Form.Profile.Sections.socialIdentity')).toBeInTheDocument();
			expect(screen.getByText('Form.Profile.Sections.healthAndSafety')).toBeInTheDocument();
			expect(screen.getByText('Form.Profile.Sections.organization')).toBeInTheDocument();
			expect(screen.getByText('Form.Profile.Sections.address')).toBeInTheDocument();
		});
	});

	describe('Accessibility', () => {
		it('uses form element for semantic HTML', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const form = screen.getByRole('form');
			expect(form.tagName).toBe('FORM');
		});

		it('all inputs have name attributes', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const inputs = document.querySelectorAll('input, select, textarea');
			inputs.forEach((input) => {
				expect(input.hasAttribute('name')).toBe(true);
			});
		});

		it('required fields have required attribute', () => {
			renderWithIntl(
				<UserProvider user={user}>
					<ProfileForm />
				</UserProvider>
			);
			const requiredFields = [
				'input[name="name"]',
				'input[name="cpf"]',
				'select[name="nationality"]',
				'input[name="email"]',
				'input[name="cellphone"]',
				'input[name="birthday"]',
			];

			requiredFields.forEach((selector) => {
				const element = document.querySelector(selector) as HTMLFormElement;
				expect(element).toBeRequired();
			});
		});
	});
});
