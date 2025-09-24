import React from 'react';
import Link from "@/components/shared/link";
interface IProps {
    href: {
        pathname: string;
        query?: string;
    }
    variant?: 'base' | 'drop-shadow' | 'sub' ;
    name?: string;
}
const CategoryHeading: React.FC<IProps> = ({ href, variant, name }) => {
    return (
        <>
            {variant !== 'sub' && (
                <div className={"absolute z-5 px-4 md:px-9 bottom-5"}>
                    {
                        variant === 'drop-shadow' ?
                            <Link
                                href={href}
                                className={"font-semibold lg:text-15px xs:!text-brand-light"}>
                                {name}
                            </Link>
                            :
                            <Link
                                variant={"button-white"}
                                href={href}
                                className={"font-semibold  xl:text-13px min-w-[150px] md:min-w-[180px]"}>
                                {name}
                            </Link>
                    }
                </div>
            ) }

            {variant === 'sub' && (
                <Link
                    href={href}
                    className={"mt-3 text-sm block text-center font-semibold text-brand-dark"}>
                    {name}
                </Link>
            )}
        </>
    );
};

export default CategoryHeading;