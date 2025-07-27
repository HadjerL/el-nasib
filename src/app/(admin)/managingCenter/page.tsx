import AuthForm from "@/ui/dashboard/auth/auth-form";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata : Metadata = {
    title: "Connexion administrateur",
    description: "Connectez-vous à votre compte administrateur sur le site En Nasib.",
    openGraph: {
        title: "Connexion administrateur | En Nasib",
        description: "Connectez-vous à votre compte administrateur sur le site En Nasib.",
        url: "https://annassib.com/managingCenter",
        siteName: "En Nasib",
        locale: "fr_FR",
    },
}

export default function page(){
    return(
        <section className="bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="
                gap-16 items-center justify-center max-h-screen h-screen p-4
                bg-[url('/dots-pattern.svg')] sm:p-34 md:p-40 lg:p-62
                flex flex-col 
            ">
            <div className="
                flex flex-col items-center justify-center gap-8 w-full sm:p-16
                py-10 px-4 bg-[var(--light)] border shadow-lg rounded-2xl
            ">
                <div className="flex flex-col gap-4">
                    <div className="text-center">
                        <h1 className="font-extrabold text-3xl text-gray-800">Se connecter</h1>
                        <p className="text-gray-500">Entrez vos informations pour vous connecter</p>
                    </div>
                </div>
                <Suspense>
                    <AuthForm/>
                </Suspense>
            </div>
            </div>
        </section>
    )
}