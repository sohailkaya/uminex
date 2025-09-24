import React from 'react';
import Image from "@/components/shared/image";
import Link from "@/components/shared/link";
import {StaticImageData} from "next/image";

interface IProps {
    href: {
        pathname: string;
        query?: string;
    }
    src:string| StaticImageData;
    alt?: string;
}

const CategoryImage: React.FC<IProps> = ({ href, src,alt }) => {
    return (
        <Link
            href={href}
            className="relative block "
        >
            <div className="flex rounded overflow-hidden  relative z-2">
                <Image
                    src={src}
                    alt={alt || 'Product Image'}
                    width={340}
                    height={205}
                    className=" duration-500 ease-out hover:scale-109"
                />
            </div>
        </Link>
    );
};

export default CategoryImage;