export interface ProductProps {
  id: string;
  name: string;
  category: string;
  price: number;
}

export class Product {
  private readonly id: string;
  private readonly name: string;
  private readonly category: string;
  private readonly price: number;

  constructor(props: ProductProps) {
    if (!props.name || props.name.trim().length === 0) {
      throw new Error("Product name cannot be empty");
    }
    if (props.price < 0) {
      throw new Error("Product price cannot be negative");
    }
    this.id = props.id;
    this.name = props.name;
    this.category = props.category;
    this.price = props.price;
  }

  getId(): string { return this.id; }
  getName(): string { return this.name; }
  getCategory(): string { return this.category; }
  getPrice(): number { return this.price; }

  matches(query: string): boolean {
    const normalized = query.trim().toLowerCase();
    if (normalized.length === 0) return false;
    return (
      this.name.toLowerCase().includes(normalized) ||
      this.category.toLowerCase().includes(normalized)
    );
  }

  toJSON() {
    return { id: this.id, name: this.name, category: this.category, price: this.price };
  }
}