import { createContext, useEffect, useState } from "react"
import { products } from "../../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider =(props) =>{
    const currency = '₦';
    const delivery_fee = 4000;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false)
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();
    
    const addToCart = async (itemId, size) => {
        if(!size){
            toast.error('Select Product Size');
            return; //stops the execution of this function
        }
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1;
            } else{
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);
    }

    const getCartCount = () => {
        let totalCount = 0;
        for(const items in cartItems){
            for(const item in cartItems[items]){
                try{
                    if(cartItems[items][item] > 0){
                        totalCount += cartItems[items][item]
                    }
                } catch(e){

                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId, size, quantity) =>{
        let cartData = structuredClone(cartItems)
        cartData[itemId][size] = quantity;
        
        setCartItems(cartData)
        console.log(cartData)
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for(const items in cartItems){ // get all item in cartimes
            let productInfo = products.find((product) => product._id === items) // check if productIds is the same as the ids of the items in cartitems
            for(const item in cartItems[items]){ // get individual item in cartItems
                try{
                    if(cartItems[items][item] > 0) //if individual item in cartItems is greater than 0 (one and above)
                    totalAmount += productInfo.price * cartItems[items][item] //get individaual item price from products and multiply it by the individaul item and add it totalAmout (0)
                } catch(e){ 
                    console.log(e)
                }
                
            }
        }
        return totalAmount;
    }
    // useEffect(() => {
    //     console.log(cartItems);
    // }, [cartItems])
    
    const value = {
        products, currency, delivery_fee, search, setSearch, showSearch,
        setShowSearch, cartItems, addToCart, getCartCount, updateQuantity,
        getCartAmount, navigate, 
    }
    return(
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider;
