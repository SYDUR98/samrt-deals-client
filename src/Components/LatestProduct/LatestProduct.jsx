import React, { use } from 'react';
import Product from '../Product/Product';

const LatestProduct = ({latestProductPromise}) => {
    const products = use(latestProductPromise)
    console.log(products)
    return (
        <div className="max-w-2/3 mx-auto grid grid-cols-3 gap-y-6 gap-x-10">
           {
             products.map(product=><Product key={product._id} product={product}></Product>)
           }
        </div>
    );
};

export default LatestProduct;