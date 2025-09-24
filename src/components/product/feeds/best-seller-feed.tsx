'use client';

import ProductsCarousel from '@/components/product/feeds/products-carousel';
import {useBestSellerProductsQuery} from '@/services/product/get-all-best-seller-products';
import {LIMITS} from '@/services/utils/limits';
import {FC} from "react";

interface Props {
    className?: string;
    variant?: string;
    uniqueKey?: string;
}


const BestSellerFeed: FC<Props> = ({
                                       className = 'mb-8 md:mb-10',
                                       variant = 'default',
                                       uniqueKey = "best-sellers"
                                   }) => {
    
    const {data: Product = [], isLoading} = useBestSellerProductsQuery({
        limit: LIMITS.BEST_SELLER_PRODUCTS_LIMITS,
    });
    
    const sectionHeading = "Best Products";
    return (
        <ProductsCarousel
            sectionHeading={sectionHeading}
            products={Product}
            loading={isLoading}
            limit={LIMITS.BEST_SELLER_PRODUCTS_LIMITS}
            uniqueKey={uniqueKey}
            variant={variant}
            className={className}
        
        />
    );
}
export default BestSellerFeed;
