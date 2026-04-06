import React, { useEffect, useState } from 'react';
import { FaRegHeart } from "react-icons/fa";
import { BiShoppingBag } from "react-icons/bi";
import { IoMdSearch } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { cart, subscribe, removeFromCart } from '../store/card';

function Heading() {

  const [showCart, setShowCart] = useState(false);
  const [items, setItems] = useState([...cart]);

  // Subscribe to cart updates
  useEffect(() => {
    subscribe(() => {
      setItems([...cart]);
    });
  }, []);

  function toggleCart() {
    setShowCart(!showCart);
  }

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className='relative'>

      {/* Navbar */}
      <div className="navbar flex justify-between px-20 h-16 items-center bg-white">

        <h2 className="text-2xl font-bold">Center PC</h2>

        <div className="flex gap-6 items-center">

          <Link to='/'>Home</Link>
          <Link to='/products'>Products</Link>

          {/* Search */}
          <div className='relative'>
            <IoMdSearch className='absolute top-2 left-2 text-gray-400' />
            <input className='pl-6 border h-8' placeholder='Search' />
          </div>

          <FaRegHeart />

          {/* Cart */}
          <button onClick={toggleCart} className='relative'>
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded'>
              {items.length}
            </span>
            <BiShoppingBag size={22} />
          </button>

        </div>
      </div>

      {/* Drawer */}
      {showCart && (
        <div className="fixed inset-0 flex z-50">

          <div className="absolute inset-0 bg-black/50" onClick={toggleCart}></div>

          <div className="ml-auto w-[400px] bg-white h-full p-5">

            <div className="flex justify-between mb-5">
              <h2>Cart</h2>
              <IoCloseSharp onClick={toggleCart} />
            </div>

            {items.map((item, index) => (
              <div key={index} className="flex justify-between mb-4">

                <div>
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                </div>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>

              </div>
            ))}

            <h3 className="mt-4 font-bold">Total: ${subtotal}</h3>

          </div>
        </div>
      )}

    </div>
  );
}

export default Heading;