export interface Product {
  id: string;
  name: string;
  description: string;
  items: string[];
  image: string;
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  highlight?: string;
  contact?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string[];
  isPrincipal?: boolean;
  mapQuery: string;
}

export interface Stat {
  value: string;
  label: string;
}
