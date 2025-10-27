import { Link } from "react-router-dom";
import {ReactComponent as Icon} from "../assets/knot.svg"

export default function Navbar() {
    return (
        <nav class="bg-white shadow-md">
            <div class=" mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16 items-center">
                    <Link to="/" class="flex flex-row items-center text-gray-700 hover:text-blue-600">
                        <Icon className="w-10 h-10 mr-3"/>
                        Gordian Knot
                    </Link>
                    {/*Links*/}
                    <div class="flex space-x-6 items-center">
                        <Link to="/add" class="text-gray-700 hover:text-blue-600">Add</Link>
                        <Link to="/browse" class="text-gray-700 hover:text-blue-600">Browse</Link>
                        <Link to="/visualize" class="text-gray-700 hover:text-blue-600">Visualize</Link>
                    </div>
                </div>
            </div>
        </nav>

    );
}