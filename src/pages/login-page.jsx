import { useState, useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

import {
    FiMail,
    FiLock,
    FiBookOpen
} from "react-icons/fi"

import {
    showErrorToast,
    showSuccessToast
} from "../components/ux/toast"

import { useLoginAuthStore } from "../stores/authStores/loginStores"

const LoginPage = () => {

    const { login, isLoading } = useLoginAuthStore()

    useEffect(() => {

        AOS.init({
            duration: 800,
            once: true,
        })

    }, [])

    const [form, setForm] = useState({
        email: "",
        password: "",
    })

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        const success = await login(
            form.email,
            form.password
        )

        if (success) {

            showSuccessToast("Connexion réussie")

            setTimeout(() => {
                window.location.href = "/salles"
            }, 1000)

        } else {

            showErrorToast(
                "Email ou mot de passe incorrect"
            )
        }
    }

    return (

        <div className="
            min-h-screen
            bg-background
            flex
            items-center
            justify-center
            p-4
            md:p-8
        ">

            <div className="
                w-full
                max-w-6xl
                grid
                grid-cols-1
                lg:grid-cols-2
                bg-white
                rounded-4xl
                overflow-hidden
                shadow-card
                animate-fadeIn
            ">

                {/* LEFT SIDE */}

                <div className="
                    hidden
                    lg:flex
                    flex-col
                    justify-between
                    bg-primary
                    text-white
                    p-12
                    relative
                    overflow-hidden
                ">

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-72
                        h-72
                        bg-secondary/20
                        rounded-full
                        blur-3xl
                    " />

                    <div
                        className="relative z-10"
                        data-aos="fade-right"
                    >

                        <div className="
                            flex
                            items-center
                            gap-3
                            mb-8
                        ">

                            <div className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-secondary
                                flex
                                items-center
                                justify-center
                                shadow-button
                            ">

                                <FiBookOpen size={28} />

                            </div>

                            <div>

                                <h1 className="
                                    text-4xl
                                    font-bold
                                    font-heading
                                ">
                                    PLANIFY
                                </h1>

                                <p className="
                                    text-white/70
                                    mt-1
                                ">
                                    Smart University Scheduler
                                </p>

                            </div>

                        </div>

                        <h2 className="
                            text-5xl
                            font-bold
                            leading-tight
                            font-heading
                        ">
                            Gérez vos emplois du temps intelligemment
                        </h2>

                        <p className="
                            mt-6
                            text-lg
                            text-white/80
                            leading-relaxed
                        ">
                            Planifiez les cours, gérez les salles,
                            les enseignants et les réservations
                            dans une seule plateforme moderne.
                        </p>

                    </div>

                    <div
                        className="
                            relative
                            z-10
                            flex
                            gap-6
                            mt-10
                        "
                    >

                        <div className="card bg-white/10 backdrop-blur-md text-white">
                            <h3 className="text-3xl font-bold">
                                120+
                            </h3>

                            <p className="text-white/70">
                                Salles gérées
                            </p>
                        </div>

                        <div className="card bg-white/10 backdrop-blur-md text-white">
                            <h3 className="text-3xl font-bold">
                                350+
                            </h3>

                            <p className="text-white/70">
                                Cours planifiés
                            </p>
                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE */}

                <div className="
                    flex
                    items-center
                    justify-center
                    p-8
                    md:p-14
                    bg-white
                ">

                    <div
                        className="w-full max-w-md"
                        data-aos="fade-left"
                    >

                        <div className="mb-8">

                            <h2 className="
                                text-4xl
                                font-bold
                                text-text-primary
                                font-heading
                            ">
                                Bon retour
                            </h2>

                            <p className="
                                mt-3
                                text-text-secondary
                            ">
                                Connectez-vous à votre espace PLANIFY
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* EMAIL */}

                            <div>

                                <label className="
                                    text-sm
                                    font-semibold
                                    text-text-primary
                                    mb-2
                                    block
                                ">
                                    Adresse Email
                                </label>

                                <div className="
                                    flex
                                    items-center
                                    gap-3
                                    border
                                    border-border
                                    rounded-2xl
                                    px-4
                                    py-3
                                    focus-within:ring-2
                                    focus-within:ring-secondary
                                    transition
                                ">

                                    <FiMail
                                        className="text-text-secondary"
                                        size={20}
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="exemple@gmail.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                        required
                                    />

                                </div>

                            </div>

                            {/* PASSWORD */}

                            <div>

                                <label className="
                                    text-sm
                                    font-semibold
                                    text-text-primary
                                    mb-2
                                    block
                                ">
                                    Mot de passe
                                </label>

                                <div className="
                                    flex
                                    items-center
                                    gap-3
                                    border
                                    border-border
                                    rounded-2xl
                                    px-4
                                    py-3
                                    focus-within:ring-2
                                    focus-within:ring-secondary
                                    transition
                                ">

                                    <FiLock
                                        className="text-text-secondary"
                                        size={20}
                                    />

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="********"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                        required
                                    />

                                </div>

                            </div>

                            {/* LINKS */}

                            <div className="
                                flex
                                items-center
                                justify-between
                                text-sm
                            ">

                                <a
                                    href="/verify-account"
                                    className="
                                        text-secondary
                                        hover:underline
                                    "
                                >
                                    Mot de passe oublié ?
                                </a>

                            </div>

                            {/* BUTTON */}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="
                                    w-full
                                    button-primary
                                    hover:button-primary-hover
                                    py-4
                                    text-lg
                                    disabled:opacity-70
                                    disabled:cursor-not-allowed
                                "
                            >

                                {isLoading
                                    ? "Connexion..."
                                    : "Se Connecter"
                                }

                            </button>

                            {/* REGISTER */}

                            <div className="
                                text-center
                                text-sm
                                text-text-secondary
                            ">

                                Vous n'avez pas encore de compte ?

                                <a
                                    href="/register"
                                    className="
                                        text-secondary
                                        font-semibold
                                        ml-2
                                        hover:underline
                                    "
                                >
                                    Inscrivez-vous
                                </a>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default LoginPage