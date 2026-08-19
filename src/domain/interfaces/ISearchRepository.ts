import { Product } from '@/domain/entities/Product';

export interface ISearchRepository {
  search(searchTerm: string): Promise<Product[]>;
}