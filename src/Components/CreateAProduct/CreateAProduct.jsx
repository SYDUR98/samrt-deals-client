// import axios from "axios";
import React, { useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
// import useAxios from "../../hooks/useAxios";

const CreateAProduct = () => {
    const {user} = useAuth()
    // const axiosInstance = useAxios()
    const axiosSecure = useAxiosSecure()


  const [product, setProduct] = useState({
    _id: "",
    title: "",
    price_min: "",
    price_max: "",
    email: "",
    category: "",
    created_at: "",
    image: "",
    status: "",
    location: "",
    seller_image: "",
    seller_name: "",
    condition: "",
    usage: "",
    description: "",
    seller_contact: "",
  });

  // destructuring
  const {
    _id,
    title,
    price_min,
    price_max,
    email,
    category,
    created_at,
    image,
    status,
    location,
    seller_image,
    seller_name,
    condition,
    usage,
    description,
    seller_contact,
  } = product;

  const handleCreateAProduct = (e) =>{
    
    e.preventDefault()
    console.log('handlecreate Click')
    const title = e.target.title.value 
    const image = e.target.image.value 
    const price_min = e.target.price_min.value 
    const price_max = e.target.price_max.value 
    console.log(title,image,price_max,price_max,price_min)
    
    const newProduct = {title, image, price_min, price_max, 
        email:user.email,
        seller_name :user.displayName
    }

    // axios.post('https://smart-deals-api-server-nu.vercel.app/createproducts', newProduct)
    // .then(data=>{
    //     console.log(data)
    //     if(data.data.insertedId){
    //         alert('succesfully data inserted')
    //     }
    // })

    axiosSecure.post('/createproducts',newProduct)
    .then(data=>{
        console.log(data.data)
    })


  }


  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-semibold mb-8 text-center text-gray-700">
        Create a Product
      </h2>

      <form 
      onSubmit={handleCreateAProduct}
      className="grid grid-cols-2 gap-6">
        <div>
          <label className="block mb-1 font-medium text-gray-600">Product ID</label>
          <input type="text" name="_id" placeholder="Enter ID" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Title</label>
          <input type="text" name="title" placeholder="Product Title" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Min Price</label>
          <input type="number" name="price_min" placeholder="Min Price" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Max Price</label>
          <input type="number" name="price_max" placeholder="Max Price" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Email</label>
          <input type="email" name="email" placeholder="Seller Email" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Category</label>
          <input type="text" name="category" placeholder="Category" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Created At</label>
          <input type="text" name="created_at" placeholder="YYYY-MM-DD" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Image URL</label>
          <input type="url" name="image" placeholder="Image URL" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Status</label>
          <input type="text" name="status" placeholder="pending / approved" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Location</label>
          <input type="text" name="location" placeholder="Location" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Seller Image</label>
          <input type="url" name="seller_image" placeholder="Seller Image URL" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Seller Name</label>
          <input type="text" name="seller_name" placeholder="Seller Name" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Condition</label>
          <input type="text" name="condition" placeholder="new / used" className="input input-bordered w-full" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-600">Usage</label>
          <input type="text" name="usage" placeholder="e.g. 8 months old" className="input input-bordered w-full" />
        </div>

        <div className="col-span-2">
          <label className="block mb-1 font-medium text-gray-600">Seller Contact</label>
          <input type="text" name="seller_contact" placeholder="Phone Number" className="input input-bordered w-full" />
        </div>

        <div className="col-span-2">
          <label className="block mb-1 font-medium text-gray-600">Description</label>
          <textarea name="description" placeholder="Product Description" className="textarea textarea-bordered w-full"></textarea>
        </div>

        <button type="submit" className="btn btn-primary col-span-2">
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateAProduct;
