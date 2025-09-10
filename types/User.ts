export interface User {
  id: string;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  pin: string;
  address: string;
  city: string;
  userType: 'JobSeeker' | 'Employer';
  cvUri?: string;
  isApproved: boolean;
  approvedAt?: Date;
  registeredAt: Date;
}

export interface AppState {
  currentUser: User | null;
  isAuthenticated: boolean;
  registeredUsers: User[];
}