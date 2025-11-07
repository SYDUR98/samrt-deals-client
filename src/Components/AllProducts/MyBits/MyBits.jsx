import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../../Contenxt/AuthContext';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const MyBits = () => {
    const {user} = use(AuthContext)
    const [bits,setBits] = useState([])
    // console.log(user?.accessToken)

    const axiosSecure = useAxiosSecure()

    

  useEffect(()=>{
    axiosSecure.get(`mybits?email=${user?.email}`)
    .then(data=>{
      console.log(data)
      setBits(data.data)
    })
  },[user,axiosSecure])

    // useEffect(()=>{
    //   if (user?.email){
    //     fetch(`https://smart-deals-api-server-nu.vercel.app/mybits?email=${user?.email}`,
    //       {
    //         headers: {
    //           authorization: `Bearer ${user?.accessToken}`
    //         }
    //       }
    //     )
    //     .then(res=>res.json())
    //     .then(data=>{
    //         console.log(data)
    //         setBits(data)
    //     })
    //   }
        
    // },[user])

    const handleDelete = (id) =>{

        console.log(id)
        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
     console.log("button clicked")
    fetch(`https://smart-deals-api-server-nu.vercel.app/mybits/${id}`,{
        method: "DELETE"
    })
    .then(res=> res.json())
    .then(data=>{
        console.log(data)
    })

    const remainingBits = bits.filter(bid=> bid._id !==id );

    setBits(remainingBits)




    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
    }




    return (
        <div className='max-w-2/3 mx-auto'>
            <h3>My bits:{bits.length}</h3>
              <table className="table table-zebra">
              {/* head */}
              <thead>
                <tr>
                  <th>SL No</th>
                  <th>Product</th>
                  <th>Saller</th>
                  <th>Bids Pice</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              {bits.map((bid, index) => (
                <tbody>
                  {/* row 1 */}
                  <tr>
                    <th>{index + 1}</th>
                    <td>{bid.name}</td>
                    <td>{bid.email}</td>
                    <td>{bid.bid}</td>
                    <td>{
                        bid.status ?
                        <div className="badge badge-secondary">Pending</div>
                        :<div className="badge badge-success">Success</div>
                        }
                    </td>
                    <td 
                    onClick={()=>handleDelete(bid._id)}
                    className='btn btn-outline'>Remove Bid</td>
                  </tr>
                </tbody>
              ))}
            </table>
        </div>
    );
};

export default MyBits;