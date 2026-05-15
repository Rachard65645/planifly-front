import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroVehicule = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: '/vehicules/six.jpg',
            title: 'Trouvez la voiture de vos rêves',
            subtitle: "Des milliers d'annonces de particuliers et professionnels"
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
        <section className="relative h-[200px] sm:h-[250px] md:h-[300px] w-full overflow-hidden">
            <div className="relative h-full w-full">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-700 ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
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

            {/* Flèche gauche */}
            <button
                onClick={prevSlide}
                className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white hover:bg-white/30 transition-all"
            >
                <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Flèche droite */}
            <button
                onClick={nextSlide}
                className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white hover:bg-white/30 transition-all"
            >
                <ChevronRight className="w-4 h-4" />
            </button>

            {/* Indicateurs */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-1.5 rounded-full transition-all ${
                            index === currentSlide
                                ? 'w-6 bg-primary'
                                : 'w-1.5 bg-white/50 hover:bg-white/80'
                        }`}
                    />
                ))}
            </div>

            {/* Texte */}
            <div className="absolute inset-0 flex items-center">
                <div className="w-full px-[6%]">
                    <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-white mb-2">
                            {slides[currentSlide].title}
                        </h1>
                        <p className="text-sm sm:text-base text-white/90 mb-3">
                            {slides[currentSlide].subtitle}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroVehicule;