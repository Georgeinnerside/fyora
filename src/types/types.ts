// types

export type Vendor = {
  id: number;
  email: string;
  phone: string;
  post_code: string;
  vendor_type: string;
  service_offering: string;
  signup_date: string;
  status: string;
  action: "";
};

export type FilteredVendor = {
  postcode?: string;
  registration_status?: string[]; 
  vendor_type?: string[]; 
  service_offering?: string[]; 
  date_registered?: {
    start?: Date;
    end?: Date;
  };
};

export type dataProps = {
  id: number;
  email: string;
  phone: string;
  post_code: string;
  vendor_type: string;
  service_offering: string;
  signup_date: string;
  status: string;
  action: "";
};

export type TableDataProps = {
  id: number;
  email: string;
  phone: string;
  post_code: string;
  vendor_type: string;
  service_offering: string;
  signup_date: string;
  status: string;
  action: string;
};
