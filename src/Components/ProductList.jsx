// import Product from "./Components/Product";

import Product from "./Product";

const ProductList = () => {
  const product= [
   {name: "Laptop", price: "$100", avilable: true} ,
    
{name: "Car", price: "$100", avilable: false },
{name: "Mobile", price: "$100", avilable: false },
{name: "Bag", price: "$100", avilable: true },
{name: "Shoes", price: "$100", avilable: true },

    ];
    return(
      <div>
        <h1>My available Products</h1>

        {product.map((prod)=> (
          <Product
          name={prod.name}
          price={prod.price}
          available={prod.available}
          />

        ))}
      </div>
    );
  };

  export default ProductList;
