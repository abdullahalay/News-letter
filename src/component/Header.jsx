
import logo from "../assets/logo.png";
import moment from 'moment';
const Header = () => {
    const now = moment().format('MMMM Do YYYY, h:mm:ss a');
    return (
        <div className="flex flex-col justify-center items-center gap-2 py-4">
            <div className="logo">
                <img className="w-[300px]" src={logo} alt="" />
            </div>
            <div>
                <h2 className="text-gray-400">Journalism without Fear or Favour</h2>
                <p>{now}</p>
            </div>
        </div>
    );
};

export default Header;