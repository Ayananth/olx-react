import React, {useEffect, useState} from "react";
import Navbar from "../Navbar/Navbar";
import { ItemsContext } from "../Context/Item";
import { auth, fetchUserAdsFromFirestore } from "../Firebase/Firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { data } from "react-router-dom";


const MyAds = ()=>{

  const ads2 = [
    {
      id: 1,
      title: 'Keyboard deli',
      price: '₹ 200',
      image: 'https://i.rtings.com/assets/products/grP7vfOK/dell-kb216/design-medium.jpg?format=auto',
      status: 'ACTIVE',
      fromDate: 'SEP 16, 25',
      toDate: 'OCT 16, 25',
      views: '-',
      likes: 0,
      isActive: true,
      message: 'This ad is currently live'
    },
    {
      id: 2,
      title: 'Logitech wireless keyboard',
      price: '₹ 600',
      image: '/api/placeholder/60/60',
      status: 'EXPIRED',
      fromDate: 'FEB 27, 25',
      toDate: 'MAR 29, 25',
      views: 0,
      likes: 0,
      isActive: false,
      message: 'This ad was expired. If you sold it, please mark it as sold'
    },
    {
      id: 3,
      title: 'Dell wired keyboard',
      price: '₹ 300',
      image: '/api/placeholder/60/60',
      status: 'EXPIRED',
      fromDate: 'FEB 27, 25',
      toDate: 'APR 2, 25',
      views: 3,
      likes: 0,
      isActive: false,
      message: 'This ad was expired. If you sold it, please mark it as sold'
    }
  ];

  const [ads, setAds] = useState([])

  const [user, loading] = useAuthState(auth);
 

  useEffect(()=>{

    const getItems = async ()=>{
      if (loading) return; // wait until auth loads
      if (!user) {
        console.log("No user logged in");
        return;
      }
      const datas = await fetchUserAdsFromFirestore();
      setAds(datas)
    }
    
    
    getItems();
    
  }, [user, loading])




    return (
        <>
        <Navbar/>

        <div  className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen' >
            <h1 className="mb-56">ADS</h1>



    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">


      {/* Ads List */}
      <div className="space-y-4">
        {ads.map((ad) => (
          <div
            key={ad.id}
            className={`bg-white rounded-lg shadow-sm border-l-4 overflow-hidden`}
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                {/* Left Section - Image, Title, Price */}
                <div className="flex items-center space-x-4 flex-1">
                  {/* Date Range */}
                  <div className="text-xs text-gray-500 min-w-20">
                    <div>FROM:
                      <br /> {ad.createAt}</div>
                    {/* <div>TO: {ad.toDate}</div> */}
                  </div>

                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                      <div className="text-xs text-gray-500">
                        <img src={ad.imageUrl} alt="" />
                      </div>
                    </div>
                  </div>

                  {/* Title and Price */}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{ad.title}</h3>
                    <p className="text-lg font-semibold text-gray-700 mt-1">{ad.price}</p>
                  </div>

                  {/* Status Badge */}
                  <div className="px-4">

                      {ad.isActive?
                    (<span
                      className={`px-4 py-2 rounded bg-blue-500 text-white text-sm font-medium`}
                    >Active</span>) :
(                    <span
                      className={`px-4 py-2 rounded bg-red-500 text-white text-sm font-medium`}
                    >Sold</span>) 
                    }
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {ad.isActive ? (
                      <>
                        <button className="px-4 py-2 border border-blue-500 text-green-500 rounded hover:bg-blue-50 transition-colors">
                          Mark as sold
                        </button>
                        <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-blue-600 transition-colors">
                          Delete
                        </button>
                      </>
                    ) : (
                      <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-blue-600 transition-colors">
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="flex items-center space-x-6 mt-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  {/* <Eye className="w-4 h-4" /> */}
                  <span>Views: 0</span>
                </div>
                <div className="flex items-center space-x-1">
                  {/* <Heart className="w-4 h-4" /> */}
                  <span>Likes: 0</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>












        </div>



        
        
        
        </>
    )
}
export default MyAds