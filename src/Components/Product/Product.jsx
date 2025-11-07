import React from "react";
import { Link } from "react-router";

const Product = ({ product }) => {
  const {
    _id,
    title,
    image,
    price_min,
    price_max,
    condition,
    category,
    status,
    description,
  } = product;

  return (
   <div >
     <div className="border rounded-2xl shadow-md hover:shadow-lg transition p-3 w-72 bg-white ">
      {/* Product Image */}
      <div className="w-full h-44 bg-gray-200 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="mt-3 space-y-2">
        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
          {status === "pending" ? "On Sale" : status}
        </span>

        <h2 className="font-semibold text-gray-800 text-base line-clamp-2">
          {title} [{condition}]
        </h2>

        <p className="text-indigo-600 font-bold text-sm">
          ${price_min}.99 - {price_max}
        </p>

        <p className="text-gray-500 text-sm line-clamp-2">{description}</p>

        <div className="pt-2">
          <button className="w-full border border-purple-500 text-purple-600 rounded-lg py-2 text-sm hover:bg-purple-500 hover:text-white transition">
           <Link to={`/detailsProduct/${_id}`}>View Details</Link>
          </button>
        </div>
      </div>
    </div>
   </div>
  );
};

export default Product;
