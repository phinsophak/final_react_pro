import axios from "axios";
import React, { useEffect, useState } from "react";

function Axios() {
    const [sort, setSort] = useState();
  const [value, setValue] = useState([]);
  useEffect(() => {
    const fetching = async () => {
      const response = await axios.get("http://localhost:3000/products");
      setValue(response.data);
    };

    fetching();
  }, []);

  console.log(value);

  useEffect(()=>{
    const phone = () => {
        const ph = value.filter((item)=> item.category === "phone")
        setSort(ph)
    }
    phone();
  },[value])
  console.log(sort);

  return (
    <div className="w-5/6 grid grid-cols-4 m-auto gap-10 mt-10">
      {value.map((product) => (
        <div className="group relative w-[320px] rounded-3xl bg-white/70 backdrop-blur-lg shadow-lg hover:shadow-2xl transition duration-500 overflow-hidden border border-gray-200">
          {/* Image */}
          <div className="relative h-72 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover  transition duration-500"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

            {/* Category badge */}
            <span className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1 text-xs font-semibold rounded-full text-gray-800">
              {product.category}
            </span>
          </div>

          {/* Content */}
          <div className="p-5 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
              {product.name}
            </h2>

            <p className="text-sm text-gray-400">{product.model}</p>

            {/* Price + Button */}
            <div className="flex items-center justify-between pt-3">
              <span className="text-2xl font-bold text-gray-900">
                ${product.price}
              </span>

              <button className="px-4 py-2 rounded-xl bg-black text-white text-sm font-medium hover:bg-gray-800 transition">
                Buy Now
              </button>
            </div>
          </div>

          {/* Hover glow */}
          <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-blue-400/40 transition"></div>
        </div>
      ))}
    </div>
  );
}

export default Axios;
