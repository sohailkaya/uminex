import React from "react";
import { Product } from "@/services/types";
import CheckIcon from "@/components/icons/check-icon";
import {useCart} from "@/hooks/use-cart";


interface ProductActionsProps {
    product: Product;
}

const ProductLabelStock: React.FC<ProductActionsProps> = ({
                                                           product,
                                                       }) => {
    const {  id, quantity } = product;
    const { useCartHelpers } = useCart();
    const {outOfStock} = useCartHelpers();
    const statusOutOfStock = outOfStock(id) || quantity < 1;
    
    return (
            <div className="mt-1 font-medium flex items-center space-x-1 text-[12px] ">
                <CheckIcon />
                {statusOutOfStock || quantity < 1 ? (
                    <span> Out Stock</span>
                ) : (
                    <span> In Stock </span>
                )}
            </div>
    );
};

export default ProductLabelStock;