import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { statusSchema } from "./status-popup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { SelectionField } from "../products/selection-field"
import { Button } from "@/components/ui/button"
import { toast } from "react-toastify"
import { returnPartial, updateOrderStatus } from "@/lib/actions"
import { Dispatch, SetStateAction, useState } from "react"
import { Input } from "@/components/ui/input"
// import { useState } from "react"

const options = {
    "EN_ATTENTE":[
        {id: 'CONFIRMÉ', name: 'CONFIRMÉ'},
        {id: 'ANNULÉ', name: 'ANNULÉ'},
    ],
    "EN ATTENTE":[
        {id: 'CONFIRMÉ', name: 'CONFIRMÉ'},
        {id: 'ANNULÉ', name: 'ANNULÉ'},
    ],
    "CONFIRMÉ":[
        {id: 'EXPÉDIÉ', name: 'EXPÉDIÉ'},
    ],
    "EXPÉDIÉ":[
        {id: 'ARCHIVÉ', name: 'ARCHIVÉ'},
        {id: 'RETOURNÉ', name: 'RETOURNÉ'},
    ],
    "RETOURNÉ":[],
    "ARCHIVÉ":[],
    "ANNULÉ":[],
}

export default function StatusForm({
    id,
    status,
    quantity,
    setOpen,
    names,
}:{
    id: string,
    status: z.infer<typeof statusSchema>["status"],
    quantity: number[],
    setOpen: Dispatch<SetStateAction<boolean>>,
    names: { id: string, name: string; color: string, size: string }[],
}) {
    const [selectedStatus, setSelectedStatus]= useState('')
    console.log("🚀 ~ selectedStatus:", selectedStatus)
    
    const form = useForm<z.infer<typeof statusSchema>>({
        resolver: zodResolver(statusSchema),
        defaultValues: {
            status: status,
            quantities: quantity.map((qty, i) => ({
                id: names[i].id,
                quantity: qty,
            })),
        },
    })
    async function onSubmit(values: z.infer<typeof statusSchema>) {
        console.log(values)
        const NotPartial = values.quantities.every((q,i)=> (q.quantity === quantity[i]))
        console.log("🚀 ~ onSubmit ~ NotPartial:", NotPartial)
        
        try {
            if((values.status === 'RETOURNÉ' && NotPartial) || values.status !== 'RETOURNÉ') {
                const response = await updateOrderStatus(id, values.status)
                if(response.success) {
                    toast.success("Etatu de commande mise à jour avec succès")
                    setOpen(false)
                }
                else { 
                    throw new Error(response.error)
                }
            } else {
                const response = await returnPartial(
                    id,
                    values.status,
                    values.quantities.map((q, i) => ({ id: q.id, returnedQuantity: q.quantity || 0, quantity: quantity[i] || 0 }))
                );
                if (response.success) {
                    toast.success("Retour partiel enregistré avec succès");
                    setOpen(false);
                } else {
                    throw new Error(response.error);
                }
            }
        } catch (error: unknown) {
            toast.error(`Erreur lors de l'edition de l'etat de la commande ${error}`)
            console.log("Error updating order state");
        }
    }

    return(
        <div className="absolute z-10 bg-white border border-gray-300 rounded shadow-lg min-w-60 p-4 mt-1">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
                    <FormField
                        control={form.control}
                        name="status"
                        render={({field}) => (
                            <SelectionField
                                label="Etat"
                                placeholder="Séléctioner un état"
                                value={field.value || ''}
                                onChange={(value)=>{
                                    setSelectedStatus(value)
                                    field.onChange(value)
                                }}
                                options={options[status]}
                                selectedOptions={[]}
                            />
                        )}
                    />
                    {
                        selectedStatus === 'RETOURNÉ' && (
                                quantity.map((q, index) => (
                                    <FormField
                                        key={names[index].id}
                                        control={form.control}
                                        name="quantities"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Quantité</FormLabel>
                                                <span>{names[index].color} - {names[index].size} - {names[index].name}</span>
                                                <FormControl>
                                                    <Input 
                                                        type="number" 
                                                        min={0}
                                                        max={q} 
                                                        placeholder="Quantité" 
                                                        value={field.value?.[index]?.quantity || 0} 
                                                        onChange={(e) => {
                                                            const updatedValues = [...(field.value || [])];
                                                            updatedValues[index] = { id: names[index].id, quantity: parseFloat(e.target.value) || 0 };
                                                            field.onChange(updatedValues);
                                                        }}
                                                    />
                                                </FormControl>
                                                <FormMessage/>
                                            </FormItem>
                                        )}
                                    />
                                ))
                        )
                    }
                    <Button className="cursor-pointer" type="submit">Soumettre</Button>
                </form>
            </Form>
        </div>
    )
}