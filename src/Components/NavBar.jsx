import React from 'react';
import { Search, ShoppingCart, Store, User, MoreVertical } from 'lucide-react';

const NavBar = () => {
    return (
        <div>
            {/* Top Header */}
            <header className="bg-blue-600 text-white">
                <div className='max-w-full px-6'>
                    <div className='flex items-center justify-between h-14'>
                        {/* Logo */}
                        <div className='flex items-center'>
                            <div className='mr-8'>
                                <div className='text-white'>
                                    <div className='font-bold italic text-xl'>Flipkart</div>
                                    <div className='text-[11px] italic flex items-center'>
                                        Explore <span className='ml-1 text-yellow-400'>Plus</span>
                                        <svg className='w-3 h-3 ml-0.5 text-yellow-400' viewBox="0 0 10 10" fill="currentColor">
                                            <path d="M5 0 L6.5 3.5 L10 3.5 L7 6 L8.5 10 L5 7.5 L1.5 10 L3 6 L0 3.5 L3.5 3.5 Z"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SearchBar */}
                        <div className='flex-1 max-w-2xl mx-8'>
                            <div className='relative'>
                                <input 
                                    type='text' 
                                    className='w-full py-2.5 pl-4 pr-12 text-gray-700 bg-white rounded-sm focus:outline-none text-sm' 
                                    placeholder="Search for Products, Brands and More" 
                                />
                                <button className='absolute right-0 top-0 h-full px-4 text-blue-600 hover:text-blue-700'>
                                    <Search size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Right Side Icons */}
                        <div className='flex items-center space-x-8'>
                            {/* Login */}
                            <button className='flex items-center space-x-2 hover:opacity-80'>
                                <User size={20} />
                                <span className='text-base font-medium'>Login</span>
                            </button>

                            {/* Cart */}
                            <button className='flex items-center space-x-2 hover:opacity-80'>
                                <ShoppingCart size={20} />
                                <span className='text-base font-medium'>Cart</span>
                            </button>

                            {/* Become a Seller */}
                            <button className='flex items-center space-x-2 hover:opacity-80'>
                                <Store size={20} />
                                <span className='text-base font-medium'>Become a Seller</span>
                            </button>

                            {/* More Options */}
                            <button className='hover:opacity-80'>
                                <MoreVertical size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Bottom Navigation */}
            <nav className='bg-white shadow-sm border-b'>
                <div className='max-w-full px-6'>
                    <div className='flex items-center justify-between h-12'>
                        <div className='flex items-center space-x-8 text-sm font-medium'>
                            <a href='#' className='text-gray-800 hover:text-blue-600 flex items-center'>
                                Electronics
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600 flex items-center'>
                                TVs & Appliances
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Men
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Women
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Baby & Kids
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Home & Furniture
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Sports, Books & More
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Flights
                            </a>
                            <a href='#' className='text-gray-800 hover:text-blue-600'>
                                Offer Zone
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default NavBar;