import { FaPlus, FaPencil, FaTrash } from "react-icons/fa6";
import Link from 'next/link';
import { unlink } from "node:fs/promises";
import { join } from "node:path";

export function CreateButton(props:{
    item: string,
    placeholder: string,
}){
    const { item, placeholder } = props;
    return(
        <Link
            href={`/managingCenter/dashboard/${item}/create`}
            className="flex items-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/95 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 shrink-0"
        >
            <span className="hidden md:block">Créer {placeholder}</span>{' '}
            <FaPlus className="h-5 md:ml-4" />
        </Link>
    )
}

export function UpdateButton({ item, id }: { 
    id: string,
    item: string,
}) {
    return (
        <Link
            href={`/managingCenter/dashboard/${item}/${id}/edit`}
            className="rounded-md p-1"
        >
            <FaPencil className="w-5" />
        </Link>
    );
}


export async function deleteUploadedFile(imageUrl: string) {
    'use server'
    try {
        const filename = imageUrl.split('/uploads/')[1];
        if (!filename) return;
        const filePath = join(process.cwd(), 'public', 'uploads', filename);
        await unlink(filePath);
        return true;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
}


export function DeleteButton({ id, deleteFunction }: { 
    id: string,
    deleteFunction: (id: string) => Promise<{
        success: boolean;
        error?: undefined;
    } | {
        success: boolean;
        error: string;
    }>
}) {
    return (
        <form
            action={async () => {
                'use server'
                await deleteFunction(id);
            }}
        >
            <button type="submit" className="rounded-md cursor-pointer  p-1">
                <span className="sr-only">Supprimer</span>
                <FaTrash className="w-5" />
            </button>
        </form>
    );
}
