export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Inactive';
  avatarId: string;
};

export const userList: User[] = [
  { id: '1', name: 'Olivia Martin', email: 'olivia.martin@email.com', role: 'Admin', status: 'Active', avatarId: 'user-avatar-1' },
  { id: '2', name: 'Jackson Lee', email: 'jackson.lee@email.com', role: 'Editor', status: 'Active', avatarId: 'user-avatar-2' },
  { id: '3', name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', role: 'Viewer', status: 'Inactive', avatarId: 'user-avatar-3' },
  { id: '4', name: 'William Kim', email: 'will@email.com', role: 'Editor', status: 'Active', avatarId: 'user-avatar-4' },
  { id: '5', name: 'Sofia Davis', email: 'sofia.davis@email.com', role: 'Viewer', status: 'Active', avatarId: 'user-avatar-5' },
  { id: '6', name: 'Liam Garcia', email: 'liam.garcia@email.com', role: 'Editor', status: 'Active', avatarId: 'user-avatar-6' },
  { id: '7', name: 'Ava Rodriguez', email: 'ava.rodriguez@email.com', role: 'Admin', status: 'Inactive', avatarId: 'user-avatar-7' },
  { id: '8', name: 'Noah Martinez', email: 'noah.martinez@email.com', role: 'Viewer', status: 'Active', avatarId: 'user-avatar-8' },
];
