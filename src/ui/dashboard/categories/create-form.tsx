'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { useState } from "react";
import Image from "next/image";
import { z } from "zod"
import { TProductCategory } from "@/drizzle/schema/product/product-categories";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const categorySchema = z.object({
    name: z.string()
        .min(1, "Le nom est requis.")
        .max(255, "Le nom ne peut pas dépasser 255 caractères."),
    description: z.string()
        .max(500, "La description ne peut pas dépasser 500 caractères.")
        .optional(),
    image: z.instanceof(File)
        .refine(file => file.size <= MAX_FILE_SIZE, "La taille maximale est de 5MB.")
        .refine(
            file => ACCEPTED_IMAGE_TYPES.includes(file.type),
            "Seuls les formats .jpg, .png et .webp sont acceptés."
        )
        .optional()
});


export default function CreateForm({category}:{
    category?: TProductCategory
}){

    const router = useRouter();
  const [preview, setPreview] = useState<string | null>(category?.imageUrl || null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false)

  const form = useForm<z.infer<typeof categorySchema>>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name || "",
      description: category?.description || "",
      image: undefined as unknown as File,
    },
  });

  async function onSubmit(values: z.infer<typeof categorySchema>) {
    setLoading(true)
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('description', values.description || '');
    if (file) {
      formData.append('image', file);
    }
    if (!!category?.imageUrl) {
      formData.append('existingImageUrl', category?.imageUrl);
      // Log FormData contents for debugging
    }
    
    try {
      const url = category 
        ? `/api/categories/${category.id}`
        : '/api/categories';
      
      const method = category ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        console.log("🚀 ~ onSubmit ~ result:", result)
        toast.success(
          category 
            ? 'La catégorie a été mise à jour avec succès'
            : 'La catégorie a été créée avec succès'
        );
        if (!category) {
          form.reset();
          setPreview(null);
        }
        router.push('/managingCenter/dashboard/categories');
        router.refresh(); // Refresh the page to show changes
      }
    } catch (error) {
      toast.error('Une erreur est survenue');
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      form.setValue('image', selectedFile);
    }
  };

    return(
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nom de la catégorie</FormLabel>
                            <FormControl>
                                <Input placeholder="Nom de la catégorie" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Déscription de la catégorie</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Déscription de la catégorie" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Image de la catégorie</FormLabel>
                            <FormControl>
                                <div className="flex flex-col gap-4">
                                    <Input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                handleImageChange(e);
                                                field.onChange(file); // Pass the file directly here
                                            } else {
                                                field.onChange(null); // Handle null case
                                            }
                                        }}
                                    />
                                    {preview && (
                                        <div className="relative w-48 h-48">
                                            <Image
                                                src={preview}
                                                alt="Preview"
                                                fill
                                                className="object-cover rounded-lg"
                                            />
                                        </div>
                                    )}
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                  {
                    !category ?
                    loading ? "Création en cours..." : "Créer" 
                    : loading ? "Modification en cours..." : "Modifier"
                  }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}