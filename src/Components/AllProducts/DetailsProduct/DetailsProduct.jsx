import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { AuthContext } from "../../../Contenxt/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const DetailsProduct = () => {
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);

  const bidsModalRef = useRef(null);
  const { id } = useParams();
  // console.log(id,user);

  //   useEffect(() => {
  //     fetch(`https://smart-deals-api-server-nu.vercel.app/products/${id}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         console.log(data);
  //         setProduct(data);
  //       });
  //   }, [id]);

  //   console.log(product);

  const handleBidModalOpen = () => {
    bidsModalRef.current.showModal();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bit.value;
    console.log(name, email, bid);

    const bitInfo = {
      productId: id,
      name: name,
      email: email,
      bid: bid,
      status: "pending",
    };

    fetch("https://smart-deals-api-server-nu.vercel.app/allbits", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(bitInfo),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after bading:", data);
       if(data.insertedId){
         bidsModalRef.current.close();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your bids has been plased",
          showConfirmButton: false,
          timer: 1500,
        });
        bitInfo._id = data.insertedId;
        const newBitInfo = [...bids,bitInfo]
        newBitInfo.sort((a,b)=> Number(b.bid) - Number(a.bid))
        setBids(newBitInfo)
       }
      });
  };

  useEffect(() => {
   axios.get(`https://smart-deals-api-server-nu.vercel.app/product/bids/${id}`)
     .then(data =>{
      console.log("after axios get",data )
      setBids(data.data)
     })
  }, [id,user]);
  // useEffect(() => {
  //   fetch(`https://smart-deals-api-server-nu.vercel.app/product/bids/${id}`
  //   )
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log("Bits for product:", data);
  //       setBids(data);
  //     });
  // }, [id,user]);

  return (
    <div>
      <div>
        {/* Open the modal using document.getElementById('ID').showModal() method */}
        {/* <button
        className="btn"
        onClick={() => document.getElementById("my_modal_5").showModal()}
      >
        open modal
      </button> */}
        <button onClick={handleBidModalOpen} className="btn btn-primary ">
          I want to Buy this
        </button>
        <dialog
          ref={bidsModalRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <div class="max-w-md mx-auto mt-10 p-6 border-2 border-dotted border-blue-400 rounded-lg shadow-lg">
              <h2 class="text-center text-lg font-semibold mb-4 text-blue-800">
                Give Seller Your Offered Price
              </h2>

              <form onSubmit={handleSubmit} class="space-y-3">
                <div class="flex gap-2">
                  <input
                    type="text"
                    name="name"
                    defaultValue={user?.displayName}
                    readOnly
                    class="w-1/2 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <input
                    type="email"
                    name="email"
                    defaultValue={user?.email}
                    readOnly
                    class="w-1/2 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <input
                  type="text"
                  name="bit"
                  placeholder="demands"
                  class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <div class="flex justify-end gap-2 pt-3">
                  <button
                    type="button"
                    class="px-4 py-2 border border-gray-400 text-gray-600 rounded-md hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                  >
                    Submit Bid
                  </button>
                </div>
              </form>
            </div>

            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
      <div>
        <h3 className="text-2xl font-bold">
          Bids for this product: {bids.length}
        </h3>
        <div className="max-w-2/3 mx-auto">
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              {/* head */}
              <thead>
                <tr>
                  <th>SL No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Bids Pice</th>
                </tr>
              </thead>
              {bids.map((bid, index) => (
                <tbody key={index}>
                  {/* row 1 */}
                  <tr>
                    <th>{index + 1}</th>
                    <td>{bid.name}</td>
                    <td>{bid.email}</td>
                    <td>{bid.bid}</td>
                  </tr>
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsProduct;
