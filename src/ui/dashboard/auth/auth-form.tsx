'use client'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod"
import { BsExclamationCircle } from "react-icons/bs";
import { useSearchParams } from 'next/navigation';
import { logIn } from '@/lib/actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { useActionState } from 'react';
import { z } from "zod"

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const authSchema = z.object({
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "Numéro de téléphone non valide."),
    password: z
        .string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .regex(/[a-zA-Z]/, "Le mot de passe doit contenir au moins une lettre.")
        .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre.")
        .regex(/[@$!%*?&]/, "Le mot de passe doit contenir au moins un caractère spécial."),
});

export default function AuthForm(){
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get('callbackUrl') || '/managingCenter/dashboard';
    const [errorMessage, formAction, isPending] = useActionState(
        logIn,
        undefined,
    );

    const form = useForm<z.infer<typeof authSchema>>({
        resolver: zodResolver(authSchema),
        defaultValues: {
            phoneNumber: "",
            password: "",
        },
    })
    // function onSubmit(values: z.infer<typeof authSchema>) {
    //     // Faites quelque chose avec les valeurs du formulaire.
    //     // ✅ Cela sera sûr et validé.
    //     console.log(values)
    // }
    return(
        <Form {...form}>
            <form action={formAction} className="space-y-6 flex flex-col items-center w-full">
                <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({field})=>(
                        <FormItem className="w-full">
                            <FormLabel>Numéro de téléphone</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="Votre numéro de téléphone" {...field}/>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="password"
                    render={({field})=>(
                        <FormItem className="w-full">
                            <FormLabel>Mot de passe</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="Votre mot de passe" {...field}/>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <input type="hidden" name="redirectTo" value={callbackUrl} />
                <Button  aria-disabled={isPending} type="submit" className="w-full">Se connecter</Button>
                {errorMessage && (
                    <>
                        <BsExclamationCircle className="h-5 w-5 text-red-500" />
                        {
                            errorMessage.errors.phoneNumber && (
                                errorMessage.errors.phoneNumber.map((err) => (
                                    <p key={err} className="text-sm text-red-500">{err}</p>
                                ))
                            )
                        }
                        {
                            errorMessage.errors.password && (
                                errorMessage.errors.password.map((err) => (
                                    <p key={err} className="text-sm text-red-500">{err}</p>
                                ))
                            )
                        }
                    </>
                )}
            </form>
        </Form>
    )
}
