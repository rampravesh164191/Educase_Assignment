import { Link } from "react-router-dom"
export default function CreateAccount(){
    return (
        <div className="border w-[350px] m-auto mt-[50px] h-[600px] p-3 flex flex-col gap-3 justify-between bg-gray-50">
            <div className="w-full">
                <h1 className="text-2xl font-bold">Create your</h1>
                <h1 className="text-2xl mb-2 font-bold">PopX account</h1>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Full Name *</legend>
                    <input className="px-2 w-full outline-0" type="text" placeholder="Enter your Name" />
                </fieldset>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Phone Number *</legend>
                    <input className="px-2 w-full outline-0" type="Number" placeholder="Enter your phone Number" />
                </fieldset>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Email Address *</legend>
                    <input className="px-2 w-full outline-0" type="email" placeholder="Enter Email Address" />
                </fieldset>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm">
                    <legend className="ml-2 text-blue-700">Password *</legend>
                    <input className="px-2 w-full outline-0" type="password" placeholder="Enter password" />
                </fieldset>
                <fieldset className="border flext items-center justify-center pb-2 rounded-sm mb-4">
                    <legend className="ml-2 text-blue-700">Company Name</legend>
                    <input className="px-2 w-full outline-0" type="password" placeholder="Enter company name" />
                </fieldset>
                <label>Are you an Agency? *</label>
                <br />
                <label className="mr-1">Yes</label>
                <input className="mr-6" type="radio" name="agency" />
                <label className="mr-1">No</label>
                <input type="radio" name="agency" />
            </div>
            <div className="w-full">
                <Link to="/settings"><button className="w-full py-2 mb-1 rounded-sm bg-blue-600 text-white cursor-pointer">Create Account</button></Link>
            </div>
        </div>
    )
}