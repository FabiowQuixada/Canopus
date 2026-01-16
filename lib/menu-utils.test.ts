import { describe, it, expect, vi } from 'vitest';
import { getMenuForUser } from './menu-utils';
import { createUser, createCoordinatorUser } from '@/__tests__/factories/userFactory';
import { MenuItem } from '@/types/menu-item';

describe('getMenuForUser', () => {
    it('returns base menu items for all users', () => {
        const user = createUser();
        const menu = getMenuForUser(user);

        expect(menu[0]).toContainEqual({
            href: '/account/profile',
            label: 'Header.Menu.profile',
        });
        expect(menu[0]).toContainEqual({
            href: '/punches',
            label: 'Header.Menu.punches',
        });
        expect(menu[0]).toContainEqual({
            href: '/pendencies',
            label: 'Header.Menu.pendencies',
        });
    });

    it('includes kanban menu item for all users', () => {
        const user = createUser();
        const menu = getMenuForUser(user);

        expect(menu[1]).toContainEqual({
            href: '/kanban',
            label: 'Header.Menu.kanban',
        });
    });

    it('includes sign out menu item for all users', () => {
        const user = createUser();
        const menu = getMenuForUser(user);
        const lastMenu = menu[menu.length - 1];

        expect(lastMenu).toContainEqual({
            href: '/signout',
            label: 'Header.Menu.signout',
        });
    });

    it('includes coordinator menu items when user is coordinator', () => {
        const user = createCoordinatorUser();
        const menu = getMenuForUser(user);

        expect(menu).toHaveLength(4);
        expect(menu[2]).toContainEqual({
            href: '/users',
            label: 'Header.Menu.members',
        });
        expect(menu[2]).toContainEqual({
            href: '/invitations',
            label: 'Header.Menu.invitations',
        });
        expect(menu[2]).toContainEqual({
            href: '/departments',
            label: 'Header.Menu.departments',
        });
    });

    it('excludes coordinator menu items when user is not coordinator', () => {
        const user = createUser();
        const menu = getMenuForUser(user);

        const allItems = menu.flat();
        const coordinatorItems = allItems.filter((item: MenuItem) =>
            ['/users', '/invitations', '/departments'].includes(item.href)
        );

        expect(coordinatorItems).toHaveLength(0);
    });

    it('returns menu organized in sections', () => {
        const user = createUser();
        const menu = getMenuForUser(user);

        expect(Array.isArray(menu)).toBe(true);
        expect(menu.every((section: MenuItem[]) => Array.isArray(section))).toBe(true);
    });

    it('all menu items have href and label properties', () => {
        const user = createUser();
        const menu = getMenuForUser(user);

        menu.forEach((section: MenuItem[]) => {
            section.forEach(item => {
                expect(item).toHaveProperty('href');
                expect(item).toHaveProperty('label');
                expect(typeof item.href).toBe('string');
                expect(typeof item.label).toBe('string');
            });
        });
    });
});