
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider,signOut } from "firebase/auth"; 
import {connectStorageEmulator, getStorage} from 'firebase/storage'
import { collection, getDocs, getFirestore, query, where,  deleteDoc, doc } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APIKEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN ,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE,
  messagingSenderId: import.meta.env.VITE_MSG_SENDER_ID,
  appId: import.meta.env.VITE_PROJECT_ID
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);


const fetchFromFirestore = async () => {
   try {
      const productsCollection = collection(fireStore, 'Products');
      const productSnapshot = await getDocs(productsCollection);
      const productList = productSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) 
      console.log("Fetched products from Firestore:", productList);
      return productList;
    } catch (error) {
      console.error("Error fetching products from Firestore:", error);
      return [];
    }
  };

const logout = ()=>{
  try{
    signOut(auth);
  } catch(error) {
     console.log(error);
     toast.error(error.code.split('/')[1].split('-').join(" "));
     
  }
}


const fetchUserAdsFromFirestore = async () => {
  const user = auth.currentUser;

  if (!user) {
    console.log("Could not fetch user");
    return [];
  }

  try {
    const q = query(
      collection(fireStore, "Products"),
      where("userId", "==", user.uid)
    );

    const productSnapshot = await getDocs(q);
    const productList = productSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("Fetched products from Firestore:", productList);
    return productList;
  } catch (error) {
    console.error("Error fetching products from Firestore:", error);
    return [];
  }
};
const deleteProductFromFirestore = async (productId) => {
  try {
    const productRef = doc(fireStore, "Products", productId);

    await deleteDoc(productRef);

    console.log(`Product with ID ${productId} deleted successfully`);
    return true;
  } catch (error) {
    console.error("Error deleting product:", error);
    return false;
  }
};
  

  export {
    auth,
    logout,
    provider,
    storage,
    fireStore,
    fetchFromFirestore,
    fetchUserAdsFromFirestore,
deleteProductFromFirestore
  }
