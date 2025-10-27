import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav class="bg-white shadow-md">
            <div class=" mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16 items-center">
                    <Link to="/" class="text-gray-700 hover:text-blue-600">Gordian Knot</Link>
                    {/*Links*/}
                    <div class="flex space-x-6 items-center">
                        <Link to="/add" class="text-gray-700 hover:text-blue-600">Add</Link>
                        <Link to="/browse" class="text-gray-700 hover:text-blue-600">Browse</Link>
                        <Link href="visualize" class="text-gray-700 hover:text-blue-600">Visualize</Link>
                    </div>
                </div>
            </div>
        </nav>

    );
}