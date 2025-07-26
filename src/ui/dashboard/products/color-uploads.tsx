import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";

interface ColorImageUploadsProps {
    colorId: string;
    colorName: string;
    onMainImageChange: (file: File | null) => void;
    onAdditionalImagesChange: (files: File[]) => void;
    onRemove: () => void;
    mainPreview?: string;
    additionalPreviews: {url: string, file?: File}[];
}

export const ColorImageUploads: React.FC<ColorImageUploadsProps> = ({
    // colorId,
    colorName,
    onMainImageChange,
    onAdditionalImagesChange,
    onRemove,
    mainPreview,
    additionalPreviews
}) => {
    const [tempMainPreview, setTempMainPreview] = useState<string | undefined>(mainPreview);

    const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            setTempMainPreview(previewUrl);
            onMainImageChange(file);
        }
    };

    const handleRemoveMainImage = () => {
        if (tempMainPreview) URL.revokeObjectURL(tempMainPreview);
        setTempMainPreview(undefined);
        onMainImageChange(null);
    };

    return (
        <div className="space-y-6 border p-4 rounded-lg">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Images pour: {colorName}</h3>
                <Button variant="destructive" size="sm" onClick={onRemove}>
                    Supprimer cette couleur
                </Button>
            </div>

            {/* Main Image Upload */}
            <div className="space-y-2">
                <label>Image principale</label>
                <Input 
                    type="file" 
                    accept="image/*"
                    onChange={handleMainImageChange}
                />
                {tempMainPreview && (
                    <div className="relative group w-48 h-48">
                        <Image
                            src={tempMainPreview}
                            alt={`Main image for ${colorName}`}
                            fill
                            className="object-cover rounded-lg"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={handleRemoveMainImage}
                        >
                            ×
                        </Button>
                    </div>
                )}
            </div>
            
            {/* Additional Images Upload */}
            <div className="space-y-2">
                <label>Images supplémentaires</label>
                <Input 
                    type="file" 
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        if (files.length) {
                            onAdditionalImagesChange(files);
                        }
                    }}
                />
                <div className="flex flex-wrap gap-4 mt-2">
                    {additionalPreviews.map((preview, index) => (
                        <div key={index} className="relative group w-32 h-32">
                            <Image
                                src={preview.url}
                                alt={`Additional image ${index} for ${colorName}`}
                                fill
                                className="object-cover rounded-lg"
                            />
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => {
                                    URL.revokeObjectURL(preview.url);
                                    onAdditionalImagesChange(
                                        additionalPreviews
                                            .filter((_, i) => i !== index)
                                            .map(p => p.file!)
                                    );
                                }}
                            >
                                ×
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}   