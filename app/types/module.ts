export interface LoginValues {
  email: string;
  password: string;
}

export interface SignupValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RootLayoutProps {
  children: React.ReactNode;
}

export interface Customer {
  _id: string;
  Fname: string;
  email: string;
  role: string;
  status: "Active" | "Blocked" | string;
}

export interface OverviewResponse {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
}

export interface CardItem {
  title: string;
  value: number;
  icon: React.ReactNode;
  percentage: string;
  info: string;
  onclick?: () => void;
}

export interface ResetValues {
  password: string;
  confirmPassword: string;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}


export interface Props {
  label: string;
  name: string;
  value: string;
  onChange: (e: any) => void;
  onBlur: (e: any) => void;
  error?: string;
  type?: string;
}
