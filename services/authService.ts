
import { User, Role } from '../types';

const mockUsers: User[] = [
  { id: '1', name: 'Aditya Sharma', role: Role.SuperAdmin, accountId: '1' },
  { id: '2', name: 'Priya Singh', role: Role.Agent, accountId: '1' },
  { id: '3', name: 'Rohan Mehta', role: Role.Reseller, accountId: '3' },
];

const userCredentials: Record<string, string> = {
    admin: '1',
    agent: '2',
    reseller: '3',
};

const userPasswords: Record<string, string> = {
    admin: 'password',
    agent: 'password',
    reseller: 'password',
};

// Simulate a network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const login = async (username: string, password: string): Promise<User> => {
  await delay(500); // Simulate API call latency

  const userId = userCredentials[username.toLowerCase()];
  const correctPassword = userPasswords[username.toLowerCase()];

  if (userId && password === correctPassword) {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      return user;
    }
  }
  
  throw new Error('Invalid username or password.');
};

export const getUserById = (userId: string): User | undefined => {
    return mockUsers.find(u => u.id === userId);
}

export const getAllUsers = (): User[] => {
    return mockUsers;
}
