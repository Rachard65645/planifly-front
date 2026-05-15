import * as FaIcons from 'react-icons/fa';

const Footer = () =>{

    return(
        <footer className="bg-gray-800 md:px-16 lg:px-28 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3">
                <div>
                    <h2 className="text-white  text-lg font-bold mb-4">A Propos de nous</h2>
                     <p className="text-gray-300">Nous sommes une équipe dévouée à fournir les meilleurs produits et services à nos clients.</p>
                </div>
                <div>
                    <h2 className="text-white text-lg font-bold mb-4">Liens rapides</h2>

                    <ul>
                        <li><a href="#" className="hover:underline text-gray-300">Accueil</a></li>
                        <li><a href="#" className="hover:underline text-gray-300">Services</a></li>
                        <li><a href="#" className="hover:underline text-gray-300">Contact</a></li>
                        <li><a href="#" className="hover:underline text-gray-300">A Propos de nous</a></li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-white text-lg font-bold mb-4">Suivez nous</h2>
                     <ul className="flex space-x-[15px]">
                        <li><FaIcons.FaFacebookF className="text-blue-500"/><a href="" className="hover:underline text-blue-500">Facebook</a></li>
                        <li><FaIcons.FaTwitter className="text-sky-500" /><a href="" className="hover:underline text-sky-500">Twitter</a></li>
                        <li><FaIcons.FaInstagram className="text-orange-500"/><a href="" className="hover:underline text-orange-500">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-600 pt-6 text-gray-300 text-center mt-6">
                <p>@ 2026 Autoshop. Tous Droits Reservés.</p>
            </div>
        </footer>
    )
}

export default Footer