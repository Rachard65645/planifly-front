import { useState } from "react"
import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import { useVerifyAccountStore } from "../stores/authStores/verifyAccountStore"
import { showErrorToast, showSuccessToast } from "../components/ux/toast"

const VerifyAccountPage = () => {
    const { verify, isLoading } = useVerifyAccountStore()
    const [email, setEmail] = useState("")

    useEffect(() => {
        AOS.init({ duration: 1000, once: true })
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const success = await verify(email)
        if (success) {
            showSuccessToast("Code de vérification envoyé sur votre email")
            setTimeout(() => {
                window.location.href = "/update-password"
            }, 1000)
        } else {
            showErrorToast("Erreur lors de l'envoi du code")
        }
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-neutral-50">

            <div className="w-full md:w-1/2 flex flex-col items-center justify-center 
                      bg-[url('/bg-auto.avif')] bg-cover bg-center relative px-6 py-12">
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center text-white">
                    <img
                        src="/auto-logo.png"
                        className="h-32 w-32 md:h-48 md:w-48 rounded-full mx-auto"
                        alt="Logo"
                    />
                    <h1 data-aos="fade-up" className="mt-6 text-2xl md:text-4xl font-heading">
                        Vérifiez votre compte AUTOSHOP
                    </h1>
                </div>
            </div>

            <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-12">
                    <h1 className="text-2xl md:text-3xl font-bold text-center md:text-left">
                        Vérification du compte
                    </h1>

                    <form onSubmit={handleSubmit} className="grid gap-6 mt-6">
                        <input
                            type="email"
                            placeholder="Votre email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="p-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-sky-600"
                            required
                        />

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-sky-500 hover:bg-sky-600 transition 
                         p-3 rounded-xl font-bold text-white disabled:opacity-70"
                        >
                            {isLoading ? "Envoi..." : "Envoyer le code"}
                        </button>

                        <div className="text-center text-sm">
                            <span>Déjà un compte ? </span>
                            <a href="/" className="text-sky-600 hover:underline">
                                Se connecter
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default VerifyAccountPage