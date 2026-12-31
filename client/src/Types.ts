export type BasketType = {
  basketId: string;
  items: ItemType[];
};

export type ItemType = {
  productId: number;
  name: string;
  price: number;
  pictureUrl: string;
  brand: string;
  type: string;
  quantity: number;
};

export type UserType = {
  email: string;
  userName: string;
};

export type AddressType = {
  city: string;
  country: string;
  state: string;
  post_code: string;
  line1: string;
}

export type CustomerType = {
  email: string;
  name: string;
  address: AddressType;
  phone: string;
};