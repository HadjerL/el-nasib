// InputField.tsx
export default function InputField({
    id,
    label,
    required = false,
    placeholder,
    type = "text",
    name,
    value,
    error,
    onChange
}: {
    id: string;
    label: string;
    required?: boolean;
    placeholder: string;
    type?: string;
    name: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}) {
    return (
        <div className="mb-4">
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && <span className="text-red-600">*</span>}
            </label>
            <input
                required={required}
                type={type}
                id={id}
                name={name}
                value={value}
                placeholder={placeholder}
                className="w-full p-2 border rounded"
                onChange={onChange}
            />
        </div>
    );
}
