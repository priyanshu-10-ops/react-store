import productsData from "../../data/products.json"
import "./Products.css"

//Import from json file as an array of objects
//function Products() will return jsx
//Every div should have a key

//Extracted from Products function using props
function Product({id, name, image, onAddToCart}){
  return (
    <div key={id} className="product">
      <img
        src= {require(`../../assets/${image}`)}
        alt= {name}
      />
      <div className="product-name">{name}</div>
      <button className="yellow-button" onClick={()=>onAddToCart(id, name, image)}> 
        Add to Cart
      </button>
    </div>
  );
}

function Products({ onAddToCart }){
  return (
    <div className="products-container">
      
        {productsData.map(product => (
          <Product 
            key = {product.id} 
            id = {product.id} 
            name = {product.name} 
            image = {product.image}
            onAddToCart = {onAddToCart}
          />
        ))}

    </div>
  );
}

//Breaking Products function into further components
// function Products(){
//   return (
//     <div className="products-container">
      
//         {productsData.map(product => (
//           <div key={product.id} className="product">
//             <img
//               src= {require(`../../assets/${product.image}`)}
//               alt= {product.name}
//             />
//             <div className="product-name">{product.name}</div>
//             <button className="yellow-button"> Add to Cart</button>
//           </div>
//         ))}

//     </div>
//   );
// }

export default Products;