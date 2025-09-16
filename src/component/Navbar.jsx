import { Link } from "react-router-dom";
import userIcon from '../assets/user.png'


const Navbar = () => {
    return (
        <div className="flex justify-between items-center">
            <div></div>
            <div className="flex gap-5 font-serif font-semibold">
                <Link to='/'>Home</Link>
                <Link to='/home'>Carrer</Link>
                <Link to='/about'>About</Link>
            </div>
            <div className="flex justify-center items-center gap-4">
                <img className="w-[50px]" src={userIcon} alt="" />
                <Link to="/auth/login" className="bg-red-600 text-white px-4 py-2 rounded">LogIn</Link>
            </div>
            
        </div>
    );
};

export default Navbar;