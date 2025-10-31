export interface Order {
  id: number;
  createdAt: string;
  items: string[];
  type: "Доставка" | "Касса" | "Киоск" | "Зал" | "Авто";
  serving: "В пакете" | "На подносе";
}

export type OrderType = "Доставка" | "Касса" | "Киоск" | "Зал" | "Авто" | "Все";

export interface OrderCardProps {
  order: Order;
}