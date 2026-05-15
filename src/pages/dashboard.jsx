
import * as BX from "react-icons/bi";

export const Dashboard = () => {
    return (
        <div className="flex h-screen">

            {/* Slide bar */}
            <div className=" p-4 w-[250px] h-[100%] bg-neutral-900">

                <div>
                    <div className="mb-6 flex gap-[2px]"> <img className="w-[40px] h-[40px]" src="/auto-logo.png" /> <h1 className="mt-[8px] text-white font-bold">AUTOSHOP</h1> </div>

                    <ul className="space-y-4 font-bold">
                        <li className="p-2 font-bold text-sky-600 bg-sky-800/50 rounded"><a href="" className="flex gap-3"> <BX.BiSolidDashboard className="relative top-1" /> Dashboard</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600  hover:bg-sky-800/50 "><a className="flex gap-3" href=""> <BX.BiCar className="relative top-1" /> Mes vehicules</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600  hover:bg-sky-800/50 "><a className="flex gap-3" href=""> <BX.BiUser className="relative top-1" /> Utilisateurs</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600  hover:bg-sky-800/50 "><a className="flex gap-3" href=""> <BX.BiBuilding className="relative top-1" /> Entreprises</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600 hover:bg-sky-800/50"><a className="flex gap-3" href=""> <BX.BiSolidMegaphone className="relative top-1" />Mes annonces</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600 hover:bg-sky-800/50"><a className="flex gap-3" href=""> <BX.BiTransferAlt className="relative top-1" />Transactions</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600 hover:bg-sky-800/50"><a className="flex gap-3" href=""> <BX.BiBell className="relative top-1" />Notifications</a></li>
                        <li className="p-2 font-bold text-neutral-300 rounded hover:text-sky-600  hover:bg-sky-800/50"><a className="flex gap-3" href=""> <BX.BiCog className="relative top-1" />Paramètres</a></li>
                    </ul>
                    <button className="p-1 mt-15 text-white rounded bg-red-500 cursor-pointer flex justify-between gap-0.5"> <BX.BiLogOutCircle className="relative top-0.5 h-5 w-5" /> Deconnexion</button>

                </div>

            </div>
            {/* Slide bar */}

            <div className="bg-black p-6  w-[100%]">

                <div className="flex justify-between  h-[70px]">
                    <div className="text-white  h-[60px]">
                        <h1 className="font-bold">Welcome back, Jabari</h1>
                        <p className="font-thin">Here's what's happening with your listings today</p>
                    </div>
                    <div className="flex gap-1 text-white  h-15">
                        <h1>Jabari Smith <br />
                            <button className="bg-sky-600 p-1 rounded-xl cursor-pointer">Modifier</button>
                        </h1>
                        <img className="w-[60px] h-15 rounded-[100%] relative left-2 bottom-2.5" src="/cudi.jpg" />
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 justify-between w-full">


                    {/* Cards */}
                    <div className="flex flex-wrap gap-1 p-3 w-55 h-37.5 bg-neutral-900 rounded-2xl border border-gray-700/30">
                        <div className=" flex  justify-between w-full">
                            <div className=""><BX.BiUser className="h-12 w-12 text-sky-600 bg-sky-800/50 rounded" /> </div>
                            <div className="text-green-600 font-bold">+50%</div>
                        </div>

                        <div className="text-white">
                            <p>Utilisateurs</p>
                            <h1 className="font-extrabold text-[26px]">8</h1>
                        </div>
                    </div>
                    {/* Cards */}

                    {/* Cards */}
                    <div className="flex flex-wrap gap-1 p-3 w-55 h-37.5 bg-neutral-900 rounded-2xl border-1 border-gray-700/30">
                        <div className=" flex  justify-between w-full">
                            <div className=""><BX.BiCart className="h-12 w-12 text-sky-600 bg-sky-800/50 rounded" /> </div>
                            <div className="text-red-600 font-bold">-22%</div>
                        </div>

                        <div className="text-white">
                            <p>Ventes</p>
                            <h1 className="font-extrabold text-[26px]">4</h1>
                        </div>
                    </div>
                    {/* Cards */}

                    {/* Cards */}
                    <div className="flex flex-wrap gap-1 p-3 w-55 h-37.5 bg-neutral-900 rounded-2xl  border-1 border-gray-700/30">
                        <div className=" flex  justify-between w-full">
                            <div className=""><BX.BiSolidMegaphone className="h-12 w-12 text-sky-600 bg-sky-800/50 rounded" /> </div>
                            <div className="text-green-600 font-bold">+5%</div>
                        </div>

                        <div className="text-white">
                            <p>Annonces</p>
                            <h1 className="font-extrabold text-[26px]">14</h1>
                        </div>
                    </div>
                    {/* Cards */}

                    {/* Cards */}
                    <div className="flex flex-wrap gap-1 p-3 w-55 h-37.5 bg-neutral-900 rounded-2xl border-1 border-gray-700/30">
                        <div className=" flex  justify-between w-full">
                            <div className=""><BX.BiWallet className="h-12 w-12 text-sky-600 bg-sky-800/50 rounded" /> </div>
                            <div className="text-red-600 font-bold">-34.34%</div>
                        </div>

                        <div className="text-white">
                            <p>Revenus</p>
                            <h1 className="font-extrabold text-[26px]">$ 2400</h1>
                        </div>
                    </div>
                    {/* Cards */}

                    {/* -------------- Big list ------------- */}

                    <div className="bg-neutral-900 w-full rounded-xl">
                        <div className="flex justify-between p-2">
                            <h1 className=" text-white font-bold">My Active listings</h1>
                            <button className="text-sky-600"><a className="cursor-pointer">View all</a> </button>
                        </div>

                        <div className="h-86 overflow-y-auto  pr-2 scrollbar-thumb-sky-600 scroll-track-green-100">
                            <table className="w-full ">
                                <thead className="flex justify-between p-2 bg-gray-600/20 text-gray-600 sticky top-0 z-10">
                                    <th>Vehicules</th>
                                    <th>Immatriculation</th>
                                    <th>Model</th>
                                    <th>Prix</th>
                                    <th>Actions</th>
                                </thead>

                                <tbody className="text-white font-semibold">

                                    <tr className=" flex justify-between border-b border-gray-700/30 gap-3 p-2 ">
                                        <td> <p>BMW</p>  </td>
                                        <td className="ml-16"> <p>LT405</p> </td>
                                        <td className="ml-14"> <p>SW30</p> </td>
                                        <td className="bg-green-600/20 px-2 rounded-xl text-green-600"> <p>$ 4000</p> </td>
                                        <td className="flex gap-4 "> <BX.BiSolidPencil className="cursor-pointer" /> <BX.BiSolidBasket className="cursor-pointer" />  </td>
                                    </tr>




                                </tbody>


                            </table>
                        </div>







                    </div>














                </div>




            </div>

        </div>
    );
}