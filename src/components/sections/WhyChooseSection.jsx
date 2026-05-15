const AboutAutoSection = () => {
    return (
        <section className="w-full py-12 bg-gray-50 relative overflow-hidden">

            <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-40 right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>


            <div className="px-[8%] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">


                <div className="space-y-10 order-2 lg:order-1">

                    <div className="space-y-6 order-2 lg:order-1">

                        <div className="relative flex flex-col sm:flex-row gap-6">

                            <img
                                src="/cad.jpg"
                                alt="voiture"
                                className="w-full sm:w-[340px] h-[420px] sm:h-[480px] object-cover rounded-xl shadow-xl"
                            />

                            <img
                                src="/cle.jpg"
                                alt="voiture"
                                className="w-full sm:w-[300px] h-[320px] sm:h-[380px] object-cover rounded-xl shadow-xl sm:mt-32"
                            />

                        </div>
                    </div>


                    <p className="leading-relaxed text-gray-600 text-[1rem] max-w-xl">
                        Notre plateforme automobile connecte vendeurs et acheteurs pour
                        rendre l’achat de véhicule plus simple, rapide et totalement
                        sécurisé.
                    </p>

                </div>



                <div className="order-1 lg:order-2">

                    <p className="text-primary font-semibold mb-3 uppercase tracking-wider">
                        À propos de notre plateforme
                    </p>


                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-accent animate-slideUp mb-6">
                        Une nouvelle façon
                        <br />
                        d’acheter et vendre
                        <br />
                        des véhicules
                    </h2>


                    <p className="text-gray-600 mb-6 leading-relaxed max-w-xl">
                        Notre marketplace automobile permet aux utilisateurs de découvrir
                        facilement des véhicules, publier leurs annonces et entrer en
                        contact avec des vendeurs fiables.
                    </p>


                    <p className="text-gray-600 mb-12 leading-relaxed max-w-xl">
                        Notre objectif est de créer un écosystème automobile moderne basé
                        sur la confiance, la transparence et la simplicité.
                    </p>



                    <div className="flex flex-col md:flex-row gap-10 items-start">


                        <div className="bg-primary text-white w-[170px] h-[190px] flex flex-col items-center justify-center text-center rounded-2xl shadow-lg">

                            <span className="text-5xl font-bold">
                                200+
                            </span>

                            <span className="text-white mt-3 text-sm">
                                Véhicules
                                <br />
                                disponibles
                            </span>

                        </div>



                        <ul className="space-y-4 text-gray-700">

                            <li className="flex items-start gap-3">
                                <span className="text-primary text-lg">✔</span>
                                Publication simple et rapide des annonces
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="text-primary text-lg">✔</span>
                                Véhicules vérifiés et informations fiables
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="text-primary text-lg">✔</span>
                                Recherche intelligente de véhicules
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="text-primary text-lg">✔</span>
                                Contact direct avec les vendeurs
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default AboutAutoSection;