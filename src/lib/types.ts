export type UserRole = 'admin' | 'landlord' | 'tenant';

export type User = {
  id: string;
  name: string;
  role: 'Landlord' | 'Tenant' | 'Admin';
  walletAddress: string;
  joinedDate: string;
  avatarUrl: string;
};

export type Property = {
  id: string;
  title: string;
  address: string;
  rent: number;
  status: 'Available' | 'Rented' | 'Pending Approval';
  imageUrlId: string;
  landlord: User;
  description: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
};

export type Transaction = {
  id: string;
  propertyTitle: string;
  amount: number;
  type: 'Rent Payment' | 'Deposit' | 'Lease Creation';
  date: string;
  txHash: string;
};
