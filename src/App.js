import { useState } from "react";
import Header from "./components/Header/Header";
import Products from "./components/Products/Products";
import Cart  from "./components/Cart/Cart";

function App() {
  const [showCart, setShowCart] = useState(false); //[state, setter]
  const [cartItems, setCartItems] = useState([]); 
  
  const openCart = () => setShowCart(true);
  const closeCart = () => setShowCart(false);
  // function openCart(){
  //   setShowCart(true);
  // }

  const handleAddToCart = (productId, productName, productImage) => {
    // let updatedCartItems = cartItems;
    // updatedCartItems = updatedCartItems.concat({
    //   id: productId,
    //   name: productName,
    //   image: productImage,
    //   quantity: 1,
    // });
    const cartItems = {
      id: productId,
      name: productName,
      image: productImage,
      quantity: 1,
    }
    setCartItems((state) => [...state, cartItems]);
    // setCartItems(updatedCartItems);
  };


  return <div>
    <Header openCart = {openCart}/>
    <Products onAddToCart = {handleAddToCart}/>
    <Cart showCart = {showCart} closeCart = {closeCart} cartItems={cartItems}/>
  </div>   
}

export default App;

//We won't render cart as modal inside Header