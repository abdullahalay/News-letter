import { FaGoogle, FaGithub } from 'react-icons/fa';

const SocialLogin = () => {
    return (
         <div className="w-full mx-auto mt-10 p-4 bg-white rounded-md shadow-md">
      <h2 className="text-lg font-semibold mb-4">Login With</h2>
      
      <button className="flex items-center justify-center w-full mb-3 py-2 border border-gray-300 rounded hover:bg-gray-100">
        <FaGoogle className="mr-2 text-blue-500" />
        <span>Login with Google</span>
      </button>

      <button className="flex items-center justify-center w-full py-2 border border-gray-300 rounded hover:bg-gray-100">
        <FaGithub className="mr-2" />
        <span>Login with Github</span>
      </button>
    </div>
    );
};

export default SocialLogin;