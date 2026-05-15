import { useState, useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import { useUpdatePasswordStore } from "../stores/authStores/updatePasswordStore"
import { showErrorToast, showSuccessToast } from "../components/ux/toast"
import { useVerifyAccountStore } from "../stores/authStores/verifyAccountStore"

const UpdatePasswordPage = () => {
    const { updatePassword, isLoading } = useUpdatePasswordStore()
    const { verify, isLoading: isVerifying } = useVerifyAccountStore() 

    const [form, setForm] = useState({
        codeVerification: "",
        newPassword: "",
        confirmPassword: "",
    })

    useEffect(() => {
        AOS.init({ duration: 1000, once: true })

        const verificationEmail = localStorage.getItem("verificationEmail")
        if (verificationEmail) {
            setForm((prev) => ({ ...prev, codeVerification: verificationEmail }))
        }
    }, [])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (form.newPassword !== form.confirmPassword) {
            showErrorToast("Les mots de passe ne correspondent pas")
            return
        }

        const success = await updatePassword({
            codeVerification: form.codeVerification,
            newPassword: form.newPassword,
        })

        if (success) {
            showSuccessToast("Mot de passe mis à jour avec succès")
            localStorage.removeItem("verificationEmail")
            setTimeout(() => {
                window.location.href = "/"
            }, 1000)
        } else {
            showErrorToast("Erreur lors de la mise à jour du mot de passe")
        }
    }

    const handleResendCode = async () => {
        const email = localStorage.getItem("verificationEmail")
        if (!email) {
            showErrorToast("Aucun email trouvé pour renvoyer le code")
            return
        }

        const success = await verify(email)
        if (success) {
            showSuccessToast("Code de vérification renvoyé avec succès")
        } else {
            showErrorToast("Erreur lors du renvoi du code")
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
                        Mise à jour du mot de passe
                    </h1>
                </div>
            </div>

            <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-12">
                    <h1 className="text-2xl md:text-3xl font-bold text-center md:text-left">
                        Nouveau mot de passe
                    </h1>

                    <form onSubmit={handleSubmit} className="grid gap-6 mt-6">
                        <input
                            type="text"
                            name="codeVerification"
                            placeholder="Code de vérification"
                            value={form.codeVerification}
                            onChange={handleChange}
                            className="p-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-sky-600"
                            required
                        />

                        <input
                            type="password"
                            name="newPassword"
                            placeholder="Nouveau mot de passe"
                            value={form.newPassword}
                            onChange={handleChange}
                            className="p-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-sky-600"
                            required
                        />

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirmer mot de passe"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            className="p-3 rounded-xl border border-neutral-300 focus:ring-2 focus:ring-sky-600"
                            required
                        />

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-sky-500 hover:bg-sky-600 transition 
                         p-3 rounded-xl font-bold text-white disabled:opacity-70"
                        >
                            {isLoading ? "Mise à jour..." : "Mettre à jour"}
                        </button>

                        <button
                            type="button"
                            onClick={handleResendCode}
                            disabled={isVerifying}
                            className="bg-neutral-200 hover:bg-neutral-300 transition 
                         p-2 rounded-xl font-medium text-black disabled:opacity-70"
                        >
                            {isVerifying ? "Envoi..." : "Renvoyer le code"}
                        </button>

                        <div className="text-center text-sm">
                            <span>Retour à la connexion ? </span>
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

export default UpdatePasswordPage