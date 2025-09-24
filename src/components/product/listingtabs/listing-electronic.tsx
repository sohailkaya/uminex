"use client";
import ListingTabs from "@/components/product/listingtabs/listing-ui/listing-tabs";
import ProductListing from "@/components/product/listingtabs/listing-ui/product-listing";
import {useElectronicProductsQuery} from "@/services/product/get-all-electronic-products";
import {useElectronicCategoryQuery} from '@/services/product/get-electronic-category';
import Loading from "@/components/shared/loading";
import {LIMITS} from "@/services/utils/limits";
import {useListingTabs} from "@/hooks/use-listing-tabs";

interface Props {
     variant?: string;
};

const ListingElectronic: React.FC<Props> = ({variant='default'}) => {
    const { activeTab, isPending, handleTabClick } = useListingTabs();
    const {data: categories} = useElectronicCategoryQuery({
        limit: LIMITS.ELETRONIC_PRODUCTS_LIMITS,
    });

    const {
        data: products,
        isLoading,
    } = useElectronicProductsQuery({});
   
    
    return (
        <div className="mb-8 lg:mb-12">
            <div className="listing-tabs">
                <ListingTabs variant={variant} data={categories} onNavClick={handleTabClick} activeTab={activeTab}/>
                {isPending ? <Loading/>
                    : (
                    <ProductListing data={products} isLoading={isLoading} variant={variant}/>
                )}
                
            </div>
        </div>
    );
}
export default ListingElectronic;
