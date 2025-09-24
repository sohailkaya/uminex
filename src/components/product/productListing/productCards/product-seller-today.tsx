import cn from 'classnames';
import {Product} from '@/services/types';
import ProgressCard from '@/components/shared/progress-card';
import ProductImage from "@/components/product/productListing/productCardsUI/product-image";
import React from "react";
import ProductDetails from "@/components/product/productListing/productCardsUI/product-details";
import ProductPricing from "@/components/product/productListing/productCardsUI/product-pricing";
import ProductCountdownTimer from "@/components/shared/productCountdownTimer";
import {useCart} from "@/hooks/use-cart";

interface ProductProps {
    product: Product;
    className?: string;
    date: string | number | Date;
    variant?: string;
}


const ProductSellerToday: React.FC<ProductProps> = ({
                                                          product,
                                                          className,
                                                          variant="todayOffer",
                                                          date
                                                      }) => {
    const {  sold,id ,  quantity} = product  ;
    const { useCartHelpers } = useCart();
    const {outOfStock} = useCartHelpers();
    const statusOutOfStock = outOfStock(id) || quantity < 1;

    return (
        <article
            className={cn(
                'flex flex-col justify-between group product-card relative px-5 l pt-5 pb-5 card-image--nojump',
                className,
            )}
        >
            <ProductImage product={product} outOfStock={statusOutOfStock} variant={variant}  />

            <div className="flex flex-col h-full overflow-hidden relative product-cart-content bg-white/90 ">
                <ProductDetails product={product} variant={variant} />
                <ProductPricing product={product} variant={variant} />
                <ProductCountdownTimer date={date} />
                <ProgressCard soldProduct={sold} totalProduct={quantity} className="pt-3 lg:pt-5" />
            </div>
        </article>
    );
};

export default ProductSellerToday;
