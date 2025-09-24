import React from "react";
import cn from 'classnames';
import {Product} from '@/services/types';
import ProductDetails from "@/components/product/productListing/productCardsUI/product-details";
import ProductPricing from "@/components/product/productListing/productCardsUI/product-pricing";
import ProductLabelStock from "@/components/product/productListing/productCardsUI/product-label-stock";
import ProductImage from "@/components/product/productListing/productCardsUI/product-image";
import {useCart} from "@/hooks/use-cart";

interface ProductProps {
	product: Product;
	className?: string;
	variant?: string;
}

const ProductCardVertical: React.FC<ProductProps> = ({
	                                                     product,
	                                                     className,
														 variant
                                                     }) => {
	const {  id, quantity } = product ?? {};
	const { useCartHelpers } = useCart();
        const {outOfStock} = useCartHelpers();
        const statusOutOfStock = outOfStock(id) || quantity < 1;

	return (
		<article
			className={cn(
				'flex flex-col xl:flex-row items-center  gap-2 product-card relative  p-2 sm:p-4  h-full rounded bg-white',
				className,
				statusOutOfStock ? "card-image--nojump" : "card-image--jump",
			)}
		>
			<ProductImage product={product} outOfStock={statusOutOfStock} variant={variant}  />
			
			<div className="flex flex-col h-full overflow-hidden relative product-card-content">
				<ProductDetails product={product}/>
				<ProductPricing product={product}/>
				<ProductLabelStock product={product}/>
			</div>
		</article>
	);
};

export default ProductCardVertical;
