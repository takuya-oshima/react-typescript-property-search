import type { Property } from '../types/property'

//物件のデータ
const bukken1: Property = {
  id: 1,
  name: "ハティ",
  price: 85000,
  address: "埼玉県和光市白子",
  lat: 35,
  lng: 110,
};

const bukken2: Property = {
  id: 2,
  name: "ロティ",
  price: 95000,
  address: "埼玉県浦和市",
  lat: 45,
  lng: 105,
};

const bukken3: Property = {
  id: 3,
  name: "エティ",
  price: 100000,
  address: "埼玉県草加市",
  lat: 234,
  lng: 22,
};

export const bukkens: Property[] = [bukken1, bukken2, bukken3];
