import { useTranslations } from "next-intl";
import ModelSelectField from "./ModelSelectField";
import { USER, BOOLEAN, getDropDownOptions } from '@/lib/constants';
import { useState, ChangeEvent } from "react";
import { useUser } from "@/components/providers/UserProvider";

const parseNumberValue = (value?: string): number | undefined => {
	if (!value) return undefined;
	const parsed = Number.parseInt(value, 10);
	return Number.isNaN(parsed) ? undefined : parsed;
};

export default function UserDisabilityFieldSet() {
	const t = useTranslations();
	const user = useUser();
	const isInitiallyDisabled = user.isPersonWithDisability?.value === true;
	const initialDisabilityType = user.disabilityType?.value;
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
			<ModelSelectField
				attr="isPersonWithDisability"
				options={getDropDownOptions(BOOLEAN)}
				onChange={handleDisabilitySelection}
			/>
			<ModelSelectField
				attr="disabilityType"
				value={!isDisabledUser || disabilityType == null ? '' : String(disabilityType)}
				options={getDropDownOptions(USER.DISABILITY_TYPE)}
				onChange={(e: ChangeEvent<HTMLSelectElement>) => setDisabilityType(parseNumberValue(e.target.value))}
				required={isDisabledUser}
				disabled={!isDisabledUser}
			/>
		</>
	);
}
