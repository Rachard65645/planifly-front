import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: '/vehicules/six.jpg',
            title: 'Trouvez la voiture de vos rêves',
            subtitle: 'Des milliers d\'annonces de particuliers et professionnels'
        },

    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };


    return (
        <section className="relative h-screen w-full overflow-hidden">
            <div className="relative h-full w-full">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
                    </div>
                ))}
            </div>

            <button
                onClick={prevSlide}
                className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white hover:bg-white/30 transition-all"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
            <button
                onClick={nextSlide}
                className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white hover:bg-white/30 transition-all"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all ${index === currentSlide
                            ? 'w-8 bg-primary'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                            }`}
                    />
                ))}
            </div>

            <div className="absolute inset-0 flex items-center">
                <div className="w-full px-[8%]">
                    <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-3 md:mb-4 animate-slideUp">
                            {slides[currentSlide].title}
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 animate-slideUp px-4 md:px-0">
                            {slides[currentSlide].subtitle}
                        </p>

                        {/* <form onSubmit={handleSearch} className="bg-white p-2 md:p-3 rounded-2xl md:rounded-3xl shadow-bold animate-slideUp mx-4 md:mx-0">
                            <div className="flex flex-col md:flex-row gap-2">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-accent/40" />
                                    <input
                                        type="text"
                                        placeholder="Marque, modèle..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-9 md:pl-12 pr-3 md:pr-4 py-3 md:py-4 rounded-xl md:rounded-2xl bg-gray/5 border border-gray/20 focus:border-primary focus:outline-none transition-all text-sm md:text-base"
                                    />
                                </div>
                                <div className="flex-1 relative">
                                    <MapPin className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-accent/40" />
                                    <input
                                        type="text"
                                        placeholder="Localisation"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full pl-9 md:pl-12 pr-3 md:pr-4 py-3 md:py-4 rounded-xl md:rounded-2xl bg-gray/5 border border-gray/20 focus:border-primary focus:outline-none transition-all text-sm md:text-base"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-xl md:rounded-2xl hover:shadow-bold transition-all hover:scale-105 text-sm md:text-base"
                                >
                                    Rechercher
                                </button>
                            </div>
                        </form> */}

                        {/* <div className="mt-4 md:mt-6 flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start px-4 md:px-0">
                            <span className="text-white/80 text-xs md:text-sm w-full md:w-auto text-center md:text-left mb-1 md:mb-0">
                                Recherches populaires :
                            </span>
                            <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
                                {['SUV', 'Berline', 'Citadine', '4x4', 'Break'].map((tag) => (
                                    <button
                                        key={tag}
                                        className="px-3 md:px-4 py-1.5 md:py-2 bg-white/10 backdrop-blur-sm text-white text-xs md:text-sm rounded-full hover:bg-white/20 transition-all"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;