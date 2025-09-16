import { useLoaderData } from "react-router-dom";
import { FaEye } from "react-icons/fa";


const MainSection = () => {
    const {data:news} =useLoaderData();
    console.log(news);
    return (
        <div>
            <h2 className="font-semibold mb-3">Dragon news Home</h2>
            <p className="text-gray-400 text-sm">{news.length} found in this category.</p>

             {news.map((item) => (
                <div key={item._id} className="bg-white shadow-md rounded-lg mb-6 overflow-hidden">
                    {/* Author + Date */}
                    <div className="flex items-center p-4 border-b">
                        <img src={item.author.img} alt="Author" className="w-10 h-10 rounded-full mr-3" />
                        <div>
                            <h4 className="text-sm font-semibold">{item.author.name}</h4>
                            <p className="text-xs text-gray-500">{new Date(item.author.published_date).toLocaleString()}</p>
                        </div>
                    </div>

                    {/* Title + Image */}
                    <div className="p-4">
                        <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                        <img src={item.image_url} alt="News" className="w-full rounded mb-4" />
                        <p className="text-sm text-gray-700">{item.details.slice(0, 200)}... <span className="text-blue-500 cursor-pointer">read full story</span></p>
                    </div>

                    {/* Footer: Rating + Views */}
                    <div className="flex justify-between items-center p-4 border-t text-sm text-gray-600">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                            {item.rating.badge} ({item.rating.number})
                        </span>
                        <span className="flex items-center gap-1">
                            <FaEye /> {item.total_view} views
                        </span>
                    </div>
                </div>
            ))}
        </div>
            
        
    );
};

export default MainSection;