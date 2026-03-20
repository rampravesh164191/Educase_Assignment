import { Link } from "react-router-dom"
export default function Login(){
    return (
        <div className="border w-[350px] m-auto mt-[50px] h-[600px] p-3 flex flex-col gap-3 justify-between bg-gray-50">
            <div className="w-full">
                <h1 className="text-2xl font-bold">SignIn to your</h1>
                <h1 className="text-2xl mb-2 font-bold">PopX account</h1>
                <p className="mb-4 text-gray-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus </p>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Email Address</legend>
                    <input className="px-2 w-full outline-0" type="text" placeholder="Enter email address" />
                </fieldset>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Password</legend>
                    <input className="px-2 w-full outline-0" type="password" placeholder="Enter password" />
                </fieldset>
                <Link to="/login"><button className="w-full py-2 rounded-sm bg-blue-300 bg-gray-300 text-white mt-4 cursor-pointer">Login</button></Link>
            </div>
            <div className="w-full"></div>
        </div>
    )
}