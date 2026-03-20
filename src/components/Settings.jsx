import profile from "../../public/profile.jpg";
export default function Settings(){
    return (
        <div className="border w-[350px] m-auto mt-[50px] h-[600px] flex flex-col bg-gray-50">
            <div className="w-full bg-white">
                <h1 className="py-3 px-2 border-b">Account Settings</h1>
            </div>
            <div className="w-full">
                <div className="flex px-2 items-center mt-2">
                    <img className="w-[100px] rounded-full" src={profile} alt="" />
                    <div>
                        <p>Marry Doe</p>
                        <p className="text-gray-500">Marry@gmail.com</p>
                    </div>
                </div>
                <p className="px-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab doloremque animi fugit aperiam modi necessitatibus, quibusdam eaque</p>
            </div>
        </div>
    )
}