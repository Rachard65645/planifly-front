import FeaturedListings from "../components/sections/FeaturedListings"
import Hero from "../components/sections/Hero"
import VehicleSection from "../components/sections/VehicleSection"
import AboutAutoSection from "../components/sections/WhyChooseSection"


export const Home = () => {
    return (
        <>

            <Hero />
            <FeaturedListings />
            <AboutAutoSection/>
            <VehicleSection/>
        </>
    )
}