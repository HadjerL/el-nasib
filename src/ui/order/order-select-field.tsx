// SelectField.tsx
export default function SelectField({
    id,
    label,
    required = false,
    options,
    name,
    error,
    value,
    handleChange,
    handleWilayaChange,
}: {
    id: string;
    label: string;
    required?: boolean;
    options: { value: string; label: string }[];
    name: string;
    error: string;
    value: string;
    handleChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    handleWilayaChange?: (value: string) => void

}) {
    return (
        <div className="mb-4">
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && <span className="text-red-600">*</span>}
            </label>
            <select
                value={value}
                required={required}
                id={id}
                name={name}
                onChange={
                    handleWilayaChange
                    ? (e)=> handleWilayaChange(e.target.value)
                    : handleChange
                }
                className="w-full p-2 border rounded appearance-none"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
