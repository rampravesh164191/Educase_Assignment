import { Link } from "react-router-dom"
export default function Welcome(){
    return (
        <div className="border w-[350px] m-auto mt-[50px] h-[600px] p-3 flex flex-col gap-3 justify-between bg-gray-50">
            <div className="w-full"></div>
            <div className="w-full">
                <h1 className="text-2xl mb-2 font-bold">Welcome to PopX</h1>
                <p className="mb-4 text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus </p>
                <Link to="/create_account"><button className="w-full py-2 mb-1 rounded-sm bg-blue-600 text-white cursor-pointer">Create Account</button></Link>
                <Link to="/login"><button className="w-full py-2 rounded-sm bg-blue-300 cursor-pointer">Already Registered? Login</button></Link>
            </div>
        </div>
    )
}