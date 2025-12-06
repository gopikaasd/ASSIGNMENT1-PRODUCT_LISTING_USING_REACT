import React, { useState } from 'react';
// import './App.css';
import NavBar from './Components/NavBar';
import FilterBar from './Components/FilterBar';
import ProductCard from './Components/ProductCard';
import Footer from './Components/Footer';


const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const categories = ['Electronics', 'Clothing', 'Books', 'Home & Furniture', 'Sports'];

  // Products data
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 89.99,
      rating: 4.5,
      image: "https://rukminim2.flixcart.com/image/832/832/xif0q/headphone/i/c/z/noise-resistant-headphones-with-mic-sd-card-big-battery-fq-tws-original-imahgae2nwdp2azg.jpeg?q=70&crop=false"
    },

    {
      id: 2,
      name: 'T-Shirt',
      category: 'Clothing',
      price: 24.99,
      rating: 4.2,
      image: "https://rukminim2.flixcart.com/image/832/832/xif0q/t-shirt/w/t/o/m-polo-8016-kajaru-original-imahefhyrsazsbga.jpeg?q=70&crop=false"
    },
    {
      id: 3,
      name: 'Laptops',
      category: 'Electronics',
      price: 39.99,
      rating: 4.8,
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/1/x/l/-original-imahgfz4ttyc9z5y.jpeg?q=70"
    },
    {
      id: 4,
      name: 'Home Decors',
      category: 'Home & Furniture',
      price: 54.99,
      rating: 4.3,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/painting/q/l/z/18-1-sksc-mdrn-12x18-05-shri-khatu-shyam-creation-original-imahg8cqjbgnyrwx.jpeg?q=70"
    },
    {
      id: 5,
      name: 'Cycling',
      category: 'Sports',
      price: 34.99,
      rating: 4.6,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cycle/b/5/z/20t-hycrox-premium-quality-cycle-5-to-9-year-kids-20-16-xaipro-original-imahg8y8cuyhshzk.jpeg?q=70"
    },
    {
      id: 6,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 199.99,
      rating: 4.7,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/smartwatch/b/n/v/-original-imah82phwpdn7vgr.jpeg?q=70"
    },
    {
      id: 7,
      name: 'Kurta Sets',
      category: 'Clothing',
      price: 59.99,
      rating: 4.4,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/ethnic-set/n/g/y/m-34380-libas-original-imagp9xrsczqupf6.jpeg?q=70"
    },
    {
      id: 8,
      name: 'Badminton',
      category: 'Sports',
      price: 29.99,
      rating: 4.5,
      image: "https://www.jiomart.com/images/product/original/rvkgmfhifu/motionpro-badminton-racket-set-neon-green-product-images-orvkgmfhifu-p611513604-4-202505221804.jpg?im=Resize=(420,420)"
    },
    {
      id: 9,
      name: 'Table Lamp',
      category: 'Home & Furniture',
      price: 44.99,
      rating: 4.1,
      image: "https://m.media-amazon.com/images/I/71j2APSdDhL.jpg"
    },
    {
      id: 10,
      name: 'Running Shoes',
      category: 'Sports',
      price: 79.99,
      rating: 4.6,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/q/q/1/-original-imahgctghhzht4qf.jpeg?q=70"
    },
    {
      id: 11,
      name: 'Furnishing',
      category: 'Home & Furniture',
      price: 69.99,
      rating: 4.4,
      image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/2025/JULY/18/jh0xZSKg_d95883365b0a4e73b22d682c39b0dc23.jpg"
    },
    {
      id: 12, name: 'Winter Jacket',
      category: 'Clothing',
      price: 129.99,
      rating: 4.7,
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jacket/7/h/o/11-12-years-1-no-kids-girls-jacket-for-winter-wear-original-imahgna4zvspcbv4.jpeg?q=70"
    },
  ];

// Filter and sort products based on selected category and sort option

  const filteredProducts = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div >
      {/* Navigation Section */}
      <NavBar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-64 shrink-0">
            <FilterBar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              categories={categories}
            />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-700">
                {selectedCategory === 'All' ? 'All Products' : selectedCategory}
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({filteredProducts.length} items)
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id}
                  product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>
{/* Footer Section */}
      <Footer/>
    </div>
  );
};

export default App;