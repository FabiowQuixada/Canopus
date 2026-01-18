import type { UserDTO } from '@/types/user';
import { MenuItem } from '@/types/menu-item';

type TranslateFn = (key: string) => string;

const identity: TranslateFn = (key) => key;

export const getMenuForUser = (user: UserDTO, t: TranslateFn = identity): MenuItem[][] => {
	const menuList: MenuItem[][] = [[
		{
			href  : '/account/profile',
			label : t('Header.Menu.profile')
		}, {
			href  : '/punches',
			label : t('Header.Menu.punches')
		}, {
			href  : '/pendencies',
			label : t('Header.Menu.pendencies')
		}
	], [
		{
			href  : '/kanban',
			label : t('Header.Menu.kanban')
		}
	]
	];

	if (user.isCoordinator) {
		menuList.push([{
			href  : '/users',
			label : t('Header.Menu.members')
		}, {
			href  : '/invitations',
			label : t('Header.Menu.invitations')
		}, {
			href  : '/departments',
			label : t('Header.Menu.departments')
		}]);
	}

	menuList.push([{
		href  : '/signout',
		label : t('Header.Menu.signout')
	}]);

	return menuList;
};
