import React, {useEffect, useState} from "react";
import Navbar from "../Navbar/Navbar";
import { ItemsContext } from "../Context/Item";
import { auth, fetchUserAdsFromFirestore, deleteProductFromFirestore } from "../Firebase/Firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { data } from "react-router-dom";
import Sell from "../Modal/Sell";
import Login from "../Modal/Login";


const MyAds = ()=>{


  const [ads, setAds] = useState([])

  const [user, loading] = useAuthState(auth);

  const[openModal,setModal] = useState(false)
  const [openModalSell ,setModalSell] = useState(false)


  const toggleModal = ()=>{setModal(!openModal)}
  const toggleModalSell = () => {setModalSell(!openModalSell)}
  const itemsCtx =ItemsContext();
 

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

  console.log(ads);
  ads?console.log("Ad is ther"):console.log("No ads")


async function handleDelete(id) {
  const success = await deleteProductFromFirestore(id);
  if (success) {
    const datas = await fetchUserAdsFromFirestore();
    setAds(datas);
  }
}






    return (
        <>
     <Navbar toggleModal={toggleModal}   toggleModalSell={toggleModalSell}/>
     <Login  toggleModal={toggleModal}  status={openModal}/>
     <Sell setItems={(itemsCtx).setItems} toggleModalSell={toggleModalSell} status={openModalSell}  />

        <div  className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen' >
            <h1 className="mb-56">ADS</h1>



    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">


      {/* Ads List */}
      <div className="space-y-4">

        {ads.length > 0 ? ads.map((ad) => (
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
                        <button onClick={()=>handleDelete(ad.id)}
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-blue-600 transition-colors">
                          Delete
                        </button>
                      </>
                    ) : (
                      <button onClick={()=>handleDelete(ad.id)}
                       className="px-4 py-2 bg-red-500 text-white rounded hover:bg-blue-600 transition-colors">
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
        ))
        :
        <h1 className="text-center">You dont have any ads</h1>
      
      }
      </div>
    </div>












        </div>



        
        
        
        </>
    )
}
export default MyAds