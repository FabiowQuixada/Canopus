import { describe, it, expect } from 'vitest';
import { render, screen, RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'use-intl';
import SelectField from './SelectField';

// TODO Check if there is a better way to handle intl in tests
const renderWithIntl = (component: React.ReactElement): RenderResult => {
	return render(
		<IntlProvider
			locale="pt-BR"
			messages={{
				Form: {
					Fields: {
						Common: {
							select: '',
						},
					},
				},
			}}
		>
			{component}
		</IntlProvider>
	);
};

describe('SelectField Component', () => {
	const mockOptions = [
		{ value: 'option1', label: 'Option 1' },
		{ value: 'option2', label: 'Option 2' },
		{ value: 'option3', label: 'Option 3' },
	];

	it('renders select element with options', () => {
		renderWithIntl(<SelectField options={mockOptions} />);
		const select = screen.getByRole('combobox');
		expect(select).toBeInTheDocument();
	});

	it('renders all provided options', () => {
		renderWithIntl(<SelectField options={mockOptions} />);
		expect(screen.getByText('Option 1')).toBeInTheDocument();
		expect(screen.getByText('Option 2')).toBeInTheDocument();
		expect(screen.getByText('Option 3')).toBeInTheDocument();
	});

	it('renders with label when provided', () => {
		renderWithIntl(<SelectField label="Custom Label" options={mockOptions} />);
		const label = screen.getByText('Custom Label');
		expect(label).toBeInTheDocument();
	});

	it('renders label with red asterisk when required', () => {
		renderWithIntl(<SelectField label="Required Field" required options={mockOptions} />);
		const asterisk = screen.getByText('*');
		expect(asterisk).toBeInTheDocument();
		expect(asterisk).toHaveClass('text-red-600');
	});

	it('renders label without asterisk when not required', () => {
		renderWithIntl(<SelectField label="Optional Field" options={mockOptions} />);
    expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	it('renders error message when provided', () => {
		renderWithIntl(
			<SelectField
				label="Test Field"
				error="This field is required"
				options={mockOptions}
			/>
		);
		const error = screen.getByText('This field is required');
		expect(error).toBeInTheDocument();
		expect(error).toHaveClass('text-red-600');
	});

	it('does not render error message when not provided', () => {
		renderWithIntl(<SelectField options={mockOptions} />);
		const errors = screen.queryAllByText(/^This field is required$/);
		expect(errors).toHaveLength(0);
	});

	it('sets id attribute on select element', () => {
		renderWithIntl(<SelectField id="test-select" options={mockOptions} />);
		const select = screen.getByRole('combobox');
		expect(select).toHaveAttribute('id', 'test-select');
	});

	it('sets name attribute on select element', () => {
		renderWithIntl(<SelectField name="test-name" options={mockOptions} />);
		const select = screen.getByRole('combobox');
		expect(select).toHaveAttribute('name', 'test-name');
	});

	it('applies defaultValue to select element', () => {
		renderWithIntl(
			<SelectField
				defaultValue="option2"
				options={mockOptions}
			/>
		);
		const select = screen.getByRole('combobox') as HTMLSelectElement;
		expect(select.value).toBe('option2');
	});

	it('allows user to change selected option', async () => {
		const user = userEvent.setup();
		renderWithIntl(<SelectField options={mockOptions} />);
		const select = screen.getByRole('combobox') as HTMLSelectElement;

		await user.selectOptions(select, 'option1');
		expect(select.value).toBe('option1');

		await user.selectOptions(select, 'option2');
		expect(select.value).toBe('option2');
	});

	it('handles options with special characters', () => {
		const specialOptions = [
			{ value: 'opt-1', label: 'Option & Special' },
			{ value: 'opt-2', label: 'Option "Quoted"' },
		];

		renderWithIntl(<SelectField options={specialOptions} />);
		expect(screen.getByText('Option & Special')).toBeInTheDocument();
		expect(screen.getByText('Option "Quoted"')).toBeInTheDocument();
	});

	it('renders FieldWrapper container', () => {
		const { container } = renderWithIntl(<SelectField options={mockOptions} />);
		const wrapper = container.querySelector('label');
		expect(wrapper).toBeInTheDocument();
	});

	it('combines all props correctly', async () => {
		const user = userEvent.setup();
		renderWithIntl(
			<SelectField
				id="combo-field"
				name="combo-name"
				label="Combo Label"
				required
				defaultValue="option1"
				error="Combo error"
				options={mockOptions}
			/>
		);

		const select = screen.getByRole('combobox') as HTMLSelectElement;
		expect(select).toHaveAttribute('id', 'combo-field');
		expect(select).toHaveAttribute('name', 'combo-name');
		expect(select.value).toBe('option1');

		expect(screen.getByText('Combo Label')).toBeInTheDocument();
		expect(screen.getByText('*')).toBeInTheDocument();
		expect(screen.getByText('Combo error')).toBeInTheDocument();

		await user.selectOptions(select, 'option2');
		expect(select.value).toBe('option2');
	});
});
