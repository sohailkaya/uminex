import {Metadata} from "next";
import Container from "@/components/shared/container";
import CategoriesContent from "@/app/(default)/categories/categories-content";
import React from "react";
import Breadcrumb from "@/components/shared/breadcrumb";

export const metadata: Metadata = {
	title: 'Categories Page',
};
export default async function Page() {
	return (
		<Container>
			<div className="py-7 lg:py-8  blog-category">
				<Breadcrumb/>
				<div className="pt-7 lg:pt-8">
					<CategoriesContent variant={"drop-shadow"}/>
				</div>
			</div>
		</Container>
	);
}
