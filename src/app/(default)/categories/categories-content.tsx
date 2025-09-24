'use client';

import React from "react";
import {useCategoriesQuery} from "@/services/category/get-all-categories";
import {CategoryListing} from "@/components/category/category-listing";

interface IProps {
	variant?: 'base' | 'drop-shadow' ;
}

export default function CategoriesContent({ variant }: IProps) {
	const {data : categories, isLoading} = useCategoriesQuery({
		limit: 8,
	});
	
	return <CategoryListing categories = {categories} variant={variant} isLoading={isLoading}/>
}
