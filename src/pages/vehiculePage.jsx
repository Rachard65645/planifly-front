import HeroVehicule from "../components/sections/HeroVehicule"
import VehicleSection from "../components/sections/VehicleSection"

export const VehiculePage = () => {
    return (
        <>
            <HeroVehicule />
            <div className="py-16">

                <VehicleSection />

            </div>
        </>
    )
}