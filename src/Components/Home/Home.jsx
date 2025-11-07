import React from 'react';
import LatestProduct from '../LatestProduct/LatestProduct';

const latestProductPromise = fetch('https://smart-deals-api-server-nu.vercel.app/api/latestProduct')
.then(res=>res.json()
)


const Home = () => {

    return (
        <div>
           in  Home page

           <LatestProduct latestProductPromise={latestProductPromise}></LatestProduct>
        </div>
    );
};

export default Home;