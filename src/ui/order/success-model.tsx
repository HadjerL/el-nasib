import Link from "next/link";
import { SetStateAction } from "react";

export default function SuccessModel({
    showSuccessModal,
    setShowSuccessModal,
} : {
    showSuccessModal: boolean;
    setShowSuccessModal: (value: SetStateAction<boolean>) => void
}){
    return (
        <>
            {showSuccessModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg text-center">
                        <h2 className="text-lg font-bold mb-4">تم إرسال طلبك بنجاح 🎉</h2>
                        <p className="mb-6">شكراً لشرائك! سيتم التواصل معك قريباً.</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link
                                href="/"
                                className="bg-[var(--blue)] text-white px-4 py-2 rounded hover:bg-[var(--blue)]/90"
                            >
                                متابعة التسوق
                            </Link>
                            <button
                                onClick={() => setShowSuccessModal(false)}
                                className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
                            >
                                إغلاق
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}