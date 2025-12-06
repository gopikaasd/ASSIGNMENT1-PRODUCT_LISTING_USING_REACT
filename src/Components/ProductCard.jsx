import React from 'react'

const ProductCard = ({ product }) => {


  // Alert function

  function onAddToCart() {
    alert(`${product.name} added to cart`);
    console.log(`You selected ${product.name}`);
  }

  return (

    // Product details 
    <div className="  bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={product.image}
        alt={product.name}
        className='max-w-full max-h-full object-contain'
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-blue-600">${product.price}</span>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-gray-700 font-medium">{product.rating}</span>
          </div>
        </div>
        <button
          onClick={() => onAddToCart(product.name)}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 font-medium">
          Add to Cart
        </button>
      </div>
    </div>

  );
};

export default ProductCard;
