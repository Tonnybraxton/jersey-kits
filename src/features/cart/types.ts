export interface CartLine {
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  size: string;
  sku: string;
  price: number;
  currency: string;
  quantity: number;
  personalization?: { mode: "player" | "custom"; name: string; number: number; price: number };
  badge?: { id: string; name: string; price: number };
}
