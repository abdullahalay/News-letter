import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";


const LeftNavbar = () => {
    const [categories,setCategories]=useState([]);
    useEffect(()=>{
        fetch("https://openapi.programming-hero.com/api/news/categories")
        .then(res=>res.json())
        .then(data =>setCategories(data.data.news_category));
    },[])
    return (
       <div className="">
      <h2 className="text-lg font-bold mb-4">All Categories:</h2>
      <div className="flex flex-col gap-2">
        {categories.map((category) => (
          <NavLink to={`/category/${category.category_id}`}
            key={category.category_id}
            className="px-3 py-2 bg-gray-100 text-blue-800 rounded hover:bg-blue-200 transition"
          >
            {category.category_name}
          </NavLink>
        ))}
      </div>
    </div>
    );
};

export default LeftNavbar;