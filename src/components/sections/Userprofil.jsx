import * as FaIcons from 'react-icons/fa';
import * as Lucid from 'lucide-react'
import { currentUseAuthStore } from "../../stores/userStores/currentUserStores";
import { useNavigate } from "react-router-dom";


export const Userprofil = () => {

    const logout = currentUseAuthStore((state) => state.logout);
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken")

        if (logout) logout();

        navigate("/", { replace: true });
    };

    return (
        <>

            <div className='max-w-4xl mx-auto p-4 space-y-6'>

                {/* head */}
                <div className='bg-white rounded-2xl shadow p-6 flex items-center gap-6'>
                    <img src='data:image/jpeg;base64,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' className='w-32 h-32 rounded-xl object-cover' />


                    <div className='space-y-2'>
                        <h1 className='text-2xl font-bold'>Andy</h1>
                        <p className='text-gray-700'>@Andy</p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-2'>
                        <p className='flex items-center gap-2'><Lucid.Mail className="text-sky-700" size={16} />MG@gmail.com</p>
                        <p className='flex items-center gap-2'><Lucid.Phone className="text-sky-700" size={16} />676858404</p>
                        <p className='flex items-center gap-2'><Lucid.MapPin className="text-sky-700" size={16} />Douala</p>
                        <p className='flex items-center gap-2'></p>
                        <p className='flex items-center gap-2'></p>
                    </div>
                </div>


                {/* Account info */}
                <div className='bg-white rounded-2xl shadow p-2 space-y-4'>

                    <h2 className='font-semibold text-lg flex text-white text-center gap-2 bg-sky-600 rounded p-0.5'>Informations du compte</h2>

                    <div className='space-y-2 text-gray-700'>
                        <p className='flex gap-2' npm r><Lucid.UserCircle className="text-sky-700" size={32} />Role: Utilisateur (Particulier)</p>
                        <p className='flex gap-2' npm r><Lucid.Lock className="text-sky-700" size={32} />Mot de passe: *************</p>
                        <p className='flex gap-2' npm r><Lucid.CalendarCheck className="text-sky-700" size={32} />Date de creation: 15 mars 2020</p>
                        <p className='flex gap-2' npm r><Lucid.Clock className="text-sky-700" size={32} />Derniere connexion: 20 juin 2025</p>

                    </div>
                </div>


                {/* Actions  */}
                <div className='flex gap-4'>
                    <button className='flex-1 bg-sky-600 text-white py-3 rounded-xl hover:bg-sky-700 transition'>Modifier le profil</button>
                    <button onClick={handleLogout} className='flex-1 bg-red-600 text-white py-3 rounded-xl hover:bg-red-700 transition'>Se Déconnecter</button>
                </div>

            </div>






        </>
    )

}