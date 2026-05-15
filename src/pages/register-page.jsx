import { useState, useEffect } from "react"

import AOS from "aos"
import "aos/dist/aos.css"

import {
    FiUser,
    FiMail,
    FiLock,
    FiPhone,
    FiBriefcase,
    FiHash,
    FiBookOpen
} from "react-icons/fi"

import {
    showErrorToast,
    showSuccessToast
} from "../components/ux/toast"

import { useRegisterAuthStore } from "../stores/authStores/registerStore"

const RegisterPage = () => {

    const { register, isLoading } = useRegisterAuthStore()

    useEffect(() => {

        AOS.init({
            duration: 800,
            once: true,
        })

    }, [])

    const [form, setForm] = useState({

        Name: "",
        email: "",
        password: "",
        typeCompte: "USER",
        immatriculation: "",
        telephone: "",
    })

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        const success = await register(form)

        if (success) {

            showSuccessToast(
                "Compte créé avec succès"
            )

            setTimeout(() => {

                window.location.href = "/"

            }, 1000)

        } else {

            showErrorToast(
                "Erreur lors de l'inscription"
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
                max-w-7xl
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
                        left-0
                        w-80
                        h-80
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
                            gap-4
                            mb-10
                        ">

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-secondary
                                flex
                                items-center
                                justify-center
                                shadow-button
                            ">

                                <FiBookOpen size={30} />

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
                            Rejoignez la plateforme universitaire moderne
                        </h2>

                        <p className="
                            mt-6
                            text-lg
                            text-white/80
                            leading-relaxed
                        ">
                            Centralisez la gestion des salles,
                            enseignants, cours et emplois du temps
                            dans une interface intuitive et moderne.
                        </p>

                    </div>

                    <div
                        className="
                            relative
                            z-10
                            grid
                            grid-cols-2
                            gap-5
                            mt-10
                        "
                    >

                        <div className="
                            bg-white/10
                            backdrop-blur-md
                            rounded-3xl
                            p-5
                        ">

                            <h3 className="
                                text-3xl
                                font-bold
                            ">
                                500+
                            </h3>

                            <p className="text-white/70">
                                Utilisateurs actifs
                            </p>

                        </div>

                        <div className="
                            bg-white/10
                            backdrop-blur-md
                            rounded-3xl
                            p-5
                        ">

                            <h3 className="
                                text-3xl
                                font-bold
                            ">
                                120+
                            </h3>

                            <p className="text-white/70">
                                Salles gérées
                            </p>

                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE */}

                <div className="
                    flex
                    items-center
                    justify-center
                    bg-white
                    p-8
                    md:p-14
                ">

                    <div
                        className="w-full max-w-xl"
                        data-aos="fade-left"
                    >

                        <div className="mb-8">

                            <h2 className="
                                text-4xl
                                font-bold
                                font-heading
                                text-text-primary
                            ">
                                Créer un compte
                            </h2>

                            <p className="
                                mt-3
                                text-text-secondary
                            ">
                                Commencez à utiliser PLANIFY
                                dès aujourd'hui.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            {/* NAME + PHONE */}

                            <div className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                gap-4
                            ">

                                <div>

                                    <label className="
                                        text-sm
                                        font-semibold
                                        block
                                        mb-2
                                    ">
                                        Nom complet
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
                                    ">

                                        <FiUser
                                            className="text-text-secondary"
                                            size={20}
                                        />

                                        <input
                                            type="text"
                                            name="Name"
                                            placeholder="Votre nom"
                                            value={form.Name}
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

                                <div>

                                    <label className="
                                        text-sm
                                        font-semibold
                                        block
                                        mb-2
                                    ">
                                        Téléphone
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
                                    ">

                                        <FiPhone
                                            className="text-text-secondary"
                                            size={20}
                                        />

                                        <input
                                            type="tel"
                                            name="telephone"
                                            placeholder="+237..."
                                            value={form.telephone}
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

                            </div>

                            {/* EMAIL + PASSWORD */}

                            <div className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                gap-4
                            ">

                                <div>

                                    <label className="
                                        text-sm
                                        font-semibold
                                        block
                                        mb-2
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

                                <div>

                                    <label className="
                                        text-sm
                                        font-semibold
                                        block
                                        mb-2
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

                            </div>

                            {/* ACCOUNT TYPE */}

                            {/* <div>

                                <label className="
                                    text-sm
                                    font-semibold
                                    block
                                    mb-2
                                ">
                                    Type de compte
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
                                ">

                                    <FiBriefcase
                                        className="text-text-secondary"
                                        size={20}
                                    />

                                    <select
                                        name="typeCompte"
                                        value={form.typeCompte}
                                        onChange={handleChange}
                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                        required
                                    >

                                        <option value="">
                                            Sélectionner un type
                                        </option>

                                        <option value="ENTREPRISE">
                                            Entreprise
                                        </option>

                                        <option value="USER">
                                            Particulier
                                        </option>

                                    </select>

                                </div>

                            </div> */}

                            {/* IMMATRICULATION */}

                            {form.typeCompte === "ENTREPRISE" && (

                                <div>

                                    <label className="
                                        text-sm
                                        font-semibold
                                        block
                                        mb-2
                                    ">
                                        Immatriculation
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
                                    ">

                                        <FiHash
                                            className="text-text-secondary"
                                            size={20}
                                        />

                                        <input
                                            type="text"
                                            name="immatriculation"
                                            placeholder="N° immatriculation"
                                            value={form.immatriculation}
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
                            )}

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
                                    ? "Création..."
                                    : "Créer un compte"
                                }

                            </button>

                            {/* LOGIN */}

                            <div className="
                                text-center
                                text-sm
                                text-text-secondary
                            ">

                                Vous avez déjà un compte ?

                                <a
                                    href="/"
                                    className="
                                        text-secondary
                                        font-semibold
                                        ml-2
                                        hover:underline
                                    "
                                >
                                    Se connecter
                                </a>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default RegisterPage