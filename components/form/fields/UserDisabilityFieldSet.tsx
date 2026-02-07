import { useTranslations } from "next-intl";
import SelectField from "./SelectField";
import { USER, BOOLEAN, getDropDownOptions } from '@/lib/constants';
import { useState, ChangeEvent } from "react";
import { useUser } from "@/components/providers/UserProvider";

export default function UserDisabilityFieldSet() {
	const t = useTranslations();
	const user = useUser();
	const [isDisabledUser, setDisabledUser] = useState(user.isPersonWithDisability);
	const [disabilityType, setDisabilityType] = useState(user.disabilityType);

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
				defaultValue={user.isPersonWithDisability ? BOOLEAN.true.value : BOOLEAN.false.value}
				label={t('Form.Fields.isPersonWithDisability.label')}
				options={getDropDownOptions(BOOLEAN)}
				onChange={handleDisabilitySelection}
			/>
			<SelectField
				name="disabilityType"
				label={t('Form.Fields.disabilityType.label')}
				options={getDropDownOptions(USER.DISABILITY_TYPE)}
				defaultValue={disabilityType}
				onChange={(e: ChangeEvent<HTMLSelectElement>) => setDisabilityType(e.target.value === BOOLEAN.true.value.toString() ? BOOLEAN.true.value : BOOLEAN.false.value)}
				required={isDisabledUser}
				disabled={!isDisabledUser}
			/>
		</>
	);
}
