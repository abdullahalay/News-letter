import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const FindUs = () => {
    return (
         <div className="w-full mx-auto mt-6 p-4 bg-white rounded-2xl border-2 border-amber-50">
      <h2 className="text-lg font-semibold mb-4">Find Us On</h2>
      <div className="space-y-2">
        <div className="flex items-center gap-3 p-3 border rounded-md hover:bg-gray-100 transition">
          <FaFacebookF className="text-blue-600" />
          <span>Facebook</span>
        </div>
        <div className="flex items-center gap-3 p-3 border rounded-md hover:bg-gray-100 transition">
          <FaTwitter className="text-blue-400" />
          <span>Twitter</span>
        </div>
        <div className="flex items-center gap-3 p-3 border rounded-md hover:bg-gray-100 transition">
          <FaInstagram className="text-pink-500" />
          <span>Instagram</span>
        </div>
      </div>
    </div>
    );
};

export default FindUs;