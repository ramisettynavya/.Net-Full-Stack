export interface UserType {
  email: string;
  password: string;
  role: 'Admin' | 'Employee';
}