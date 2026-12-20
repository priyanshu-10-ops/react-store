import "./Header.css"

//Taking openCart from App.js
function Header({openCart}){
  return (
    <div className="header">
      <h1>My React Store</h1>
      
      <div>
        <button className="yellow-button" onClick={openCart}>Cart</button>
      </div>

      {/* {showCart && (
        <div className="backdrop" onClick={closeCart}>
          <div className="modal">
            Hello from Cart 
          </div>
        </div>
      )} */}

    </div>
  );
}

export default Header;

// [currentState, setterFunction] = useState(initialValue)


