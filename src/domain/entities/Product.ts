export interface ProductProps {
  id: number;
  name: string;
  category: string;
  price: number;
}

export class Product {
  private readonly id: number;
  private readonly name: string;
  private readonly category: string;
  private readonly price: number;

  constructor({ id, name, category, price }: ProductProps) {
    if (id <= 0) {
      throw new Error('Product id must be greater than zero.');
    }

    if (!name.trim()) {
      throw new Error('Product name cannot be empty.');
    }

    if (!category.trim()) {
      throw new Error('Product category cannot be empty.');
    }

    if (price < 0) {
      throw new Error('Product price cannot be negative.');
    }

    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
  }

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getCategory(): string {
    return this.category;
  }

  public getPrice(): number {
    return this.price;
  }

  public matchesSearchTerm(searchTerm: string): boolean {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    if (!normalizedTerm) {
      return true;
    }

    return (
      this.name.toLowerCase().includes(normalizedTerm) ||
      this.category.toLowerCase().includes(normalizedTerm)
    );
  }
}