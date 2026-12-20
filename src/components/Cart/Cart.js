import Modal from "../UI/Modal";

function Cart({showCart, closeCart}) {
  return (
  <Modal show={showCart} onClose={closeCart}>
    Hello from Cart {/*Automatically assigned to props.children*/}
  </Modal>
  );
}

export default Cart;