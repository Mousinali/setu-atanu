
import { ContactList } from '../types';

// Initial mock data
const initialLists: ContactList[] = [
    { id: '1', name: 'Premium Customers (Urban)', count: 12540, createdDate: '2023-11-10', lastUpdated: '2023-12-01' },
    { id: '2', name: 'New Signups (Last 30 Days)', count: 875, createdDate: '2024-01-05', lastUpdated: '2024-01-20' },
    { id: '3', name: 'Diwali Promotion List', count: 35200, createdDate: '2023-10-15', lastUpdated: '2023-10-25' },
    { id: '4', name: 'Inactive Users (6 Months)', count: 4100, createdDate: '2023-09-01', lastUpdated: '2023-09-01' },
];

let storedContactLists: ContactList[] = [...initialLists];

export const getContactLists = (): ContactList[] => {
    return [...storedContactLists];
};

export const createContactList = (name: string): ContactList => {
    const newList: ContactList = {
        id: (Math.max(...storedContactLists.map(l => parseInt(l.id)), 0) + 1).toString(),
        name: name,
        count: 0,
        createdDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0],
    };
    storedContactLists = [newList, ...storedContactLists];
    return newList;
};

export const updateContactListCount = (id: string, countToAdd: number): void => {
    const listIndex = storedContactLists.findIndex(l => l.id === id);
    if (listIndex > -1) {
        storedContactLists[listIndex] = {
            ...storedContactLists[listIndex],
            count: storedContactLists[listIndex].count + countToAdd,
            lastUpdated: new Date().toISOString().split('T')[0],
        };
    }
};

export const deleteContactList = (id: string): void => {
    storedContactLists = storedContactLists.filter(l => l.id !== id);
};
