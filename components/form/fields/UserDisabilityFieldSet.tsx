import { useTranslations } from "next-intl";
import SelectField from "./SelectField";
import { USER, BOOLEAN, getDropDownOptions } from '@/lib/constants';
import { useState, ChangeEvent } from "react";
import { useUser } from "@/components/providers/UserProvider";

type UserDisabilityFieldSetProps = {
	errors?: {
		isPersonWithDisability?: string;
		disabilityType?: string;
	};
	values?: {
		isPersonWithDisability?: string;
		disabilityType?: string;
	};
};

const parseNumberValue = (value?: string): number | undefined => {
	if (!value) return undefined;
	const parsed = Number.parseInt(value, 10);
	return Number.isNaN(parsed) ? undefined : parsed;
};

export default function UserDisabilityFieldSet({ errors, values }: UserDisabilityFieldSetProps) {
	const t = useTranslations();
	const user = useUser();
	const isInitiallyDisabled = values?.isPersonWithDisability
		? values.isPersonWithDisability === BOOLEAN.true.value.toString()
		: user.isPersonWithDisability;
	const initialDisabilityType = values?.disabilityType
		? parseNumberValue(values.disabilityType)
		: user.disabilityType;
	const [isDisabledUser, setDisabledUser] = useState(isInitiallyDisabled);
	const [disabilityType, setDisabilityType] = useState(initialDisabilityType);

	const handleDisabilitySelection = (e: ChangeEvent<HTMLSelectElement>) => {
		const isDisabled = e.target.value === BOOLEAN.true.value.toString();
		setDisabledUser(isDisabled);
	
		if (!isDisabled) {
			setDisabilityType(undefined);
		}
	}

	return (
		<>
			<SelectField
				name="isPersonWithDisability"
				defaultValue={isInitiallyDisabled ? BOOLEAN.true.value : BOOLEAN.false.value}
				label={t('Model.User.Attributes.isPersonWithDisability.label')}
				options={getDropDownOptions(BOOLEAN)}
				error={errors?.isPersonWithDisability}
				onChange={handleDisabilitySelection}
			/>
			<SelectField
				name="disabilityType"
				label={t('Model.User.Attributes.disabilityType.label')}
				options={getDropDownOptions(USER.DISABILITY_TYPE)}
				defaultValue={disabilityType}
				error={errors?.disabilityType}
				onChange={(e: ChangeEvent<HTMLSelectElement>) => setDisabilityType(e.target.value === BOOLEAN.true.value.toString() ? BOOLEAN.true.value : BOOLEAN.false.value)}
				required={isDisabledUser}
				disabled={!isDisabledUser}
			/>
		</>
	);
}
