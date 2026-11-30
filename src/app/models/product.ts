
export interface Product {
  productId: number;
  name: string;
  productNumber: string;
  makeFlag: boolean;
  finishedGoodsFlag: boolean;
  color: string | null;
  safetyStockLevel: number;
  reorderPoint: number;
  standardCost: number;
  listPrice: number;
  size: string | null;
  weight: number | null;
  productLine: string | null;
  class: string | null;
  style: string | null;
  productSubcategoryId: number | null;
  productModelId: number | null;
}
