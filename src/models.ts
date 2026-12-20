// Types follow the class diagram in docs/uml/class-diagram.png

export type MenuItem = {
  id: string;
  name: string;
  uzName: string; // name in Uzbek
  category: string;
  priceUzs: number;
  prepMinutes: number;
  description: string;
  tint: string; // colour of the photo placeholder
};
