import { useTranslations } from "next-intl";
import SelectField from "./SelectField";
import { USER, BOOLEAN, getDropDownOptions } from '@/lib/constants';
import { useState, ChangeEvent } from "react";

// TODO Pass logged user disability info to pre-select options
export default function UserDisabilityFieldSet() {
	const t = useTranslations();
	const [isDisabledUser, setDisabledUser] = useState(false);
	const [disabilityType, setDisabilityType] = useState('');

	const handleDisabilitySelection = (e: ChangeEvent<HTMLSelectElement>) => {
		const isDisabled = e.target.value === BOOLEAN.true.value.toString();
		setDisabledUser(isDisabled);
	
		if (!isDisabled) {
			setDisabilityType('');
		}
	}

	return (
		<>
			<SelectField
				name="isPersonWithDisability"
				label={t('Form.Fields.isPersonWithDisability.label')}
				options={getDropDownOptions(BOOLEAN)}
				onChange={handleDisabilitySelection}
			/>
			<SelectField
				name="disabilityType"
				label={t('Form.Fields.disabilityType.label')}
				options={getDropDownOptions(USER.DISABILITY_TYPE)}
				defaultValue={disabilityType}
				onChange={(e: ChangeEvent<HTMLSelectElement>) => setDisabilityType(e.target.value)}
				required={isDisabledUser}
				disabled={!isDisabledUser}
			/>
		</>
	);
}
