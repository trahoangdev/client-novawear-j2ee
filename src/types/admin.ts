import { Product } from "./product";

export interface PageResponse<T> {
    content: T[];
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
}

export interface StatsResponse {
    totalRevenue: number;
    totalOrders: number;
    topProducts: TopProduct[];
}

export interface TopProduct {
    productId: number;
    productName: string;
    quantitySold: number;
    revenue: number;
}
