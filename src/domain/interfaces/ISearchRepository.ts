import { Product } from "../entities/Product";

export interface ISearchRepository {
  findAll(): Product[];
  search(query: string): Promise<Product[]>;
}