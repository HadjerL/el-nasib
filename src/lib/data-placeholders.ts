import { TNewUser } from "@/drizzle/schema/users/users";
import { v4 as uuidv4 } from "uuid";

export const productCategorySeed = [
    { id: uuidv4(), name: "القمصان الرجالية", description: "مجموعة مميزة من القمصان الرجالية بتصاميم شرعية أنيقة وعصرية.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "الجلابيات", description: "جلابيات شرعية رجالية مريحة ومناسبة لجميع المناسبات.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "العباءات النسائية", description: "عباءات شرعية أنيقة للنساء، بأقمشة فاخرة وتصاميم راقية.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "الإسدالات", description: "إسدالات عملية بألوان هادئة، مثالية للصلوات والخروج.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "الأطقم الشرعية الرجالية", description: "أطقم شرعية متكاملة تناسب جميع المناسبات الرسمية وغير الرسمية.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "الحجاب والطرح", description: "مجموعة متنوعة من الحجاب والطرح بأقمشة مريحة وتصاميم جميلة.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "السراويل الشرعية", description: "سراويل فضفاضة مريحة تناسب الاحتشام والأناقة.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "الأحذية الشرعية", description: "أحذية شرعية مريحة بتصاميم راقية للرجال والنساء.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "ملابس الرجال", description: "مجموعة واسعة من الملابس الرجالية التي تجمع بين الاحتشام والأناقة.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "ملابس النساء", description: "ملابس نسائية مميزة تجمع بين الحشمة والجمال، بأقمشة وتصاميم عصرية.", imageUrl: '/categories/cat.jpg' },
    { id: uuidv4(), name: "ملابس الأطفال", description: "ملابس أطفال شرعية أنيقة ومريحة تناسب جميع الأعمار والمناسبات.", imageUrl: '/categories/cat.jpg' }
];

export const productBrandSeed = [
    { id: uuidv4(), name: "البيت العتيق", description: "علامة تجارية متخصصة في الألبسة الشرعية التقليدية بجودة عالية.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "حجاب مودرن", description: "تصاميم عصرية للحجاب مع الحفاظ على الحشمة والأناقة.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "نور الإسلام", description: "ملابس شرعية بأقمشة مريحة مناسبة لكل المناسبات.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "سندس وحرير", description: "علامة تجارية مختصة في العبايات والجلابيات الراقية.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "أطياف الحجاب", description: "مجموعة متنوعة من الأوشحة والطرح الأنيقة بأسعار معقولة.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "روح الحشمة", description: "ملابس شرعية بتصاميم متميزة تجمع بين الأناقة والاحتشام.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "أصيل", description: "تصاميم كلاسيكية مستوحاة من الأزياء الإسلامية التقليدية.", imageUrl: '/brands/logo.png' },
    { id: uuidv4(), name: "وقار", description: "ملابس رجالية شرعية تشمل الأقمصة والجلابيات.", imageUrl: '/brands/logo.png' }
];

export const productColorSeed = [
    { id: uuidv4(), name: "أسود" },
    { id: uuidv4(), name: "أبيض" },
    { id: uuidv4(), name: "أزرق" },
    { id: uuidv4(), name: "بني" },
    { id: uuidv4(), name: "رمادي" }
];

export const productSizeSeed = [
    { id: uuidv4(), name: "S" },
    { id: uuidv4(), name: "M" },
    { id: uuidv4(), name: "L" },
    { id: uuidv4(), name: "XL" },
    { id: uuidv4(), name: "XXL" }
];

export const productDiscountSeed = [
    { id: uuidv4(), discount: 10, isActivated: true },
    { id: uuidv4(), discount: 20, isActivated: false }
];

export const sellingPointsSeed = [
    { id: uuidv4(), name: "النصيب - المدية", location: "14 شارع الزهور، المدية، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213700000006", email: "medea@alnassib.dz" },
    { id: uuidv4(), name: "النصيب - البرواقية", location: "8 حي الوحدة، البرواقية، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213500000007", email: "berrouaghia@alnassib.dz" },
    { id: uuidv4(), name: "النصيب - الجزائر العاصمة", location: "123 شارع الشهيد العربي بن مهيدي، الجزائر العاصمة، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213500000001", email: "algiers@alnassib.dz" },
    { id: uuidv4(), name: "النصيب - وهران", location: "45 شارع الأمير عبد القادر، وهران، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213600000002", email: "oran@alnassib.dz" },
    { id: uuidv4(), name: "النصيب - قسنطينة", location: "32 شارع أول نوفمبر، قسنطينة، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213700000003", email: "constantine@alnassib.dz" },
    { id: uuidv4(), name: "النصيب - تلمسان", location: "21 حي النصر، تلمسان، الجزائر", gmUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.998624398201!2d3.1848055748615884!3d36.72259427226931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e51f2060f814f%3A0xa47066982a52be5b!2sUniversity%20residence%20bab%20ezzouar%203!5e0!3m2!1sen!2sdz!4v1741731038490!5m2!1sen!2sdz", phoneNumber: "+213600000005", email: "tlemcen@alnassib.dz" },
];



export const admin: TNewUser[] = [
    // {firstName: 'Annassib', lastName: 'admin', password: '@su4dmin', phoneNumber: '0677777777', role: 'Admin'},
    {firstName: 'Annassib', lastName: 'Admin', password: 'o6O7ZJsxaIFQZ@AZ', phoneNumber: '0797023471', role: 'Admin'}
]

