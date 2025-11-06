import {
    productCategories,
    productBrands,
    productColors,
    productSizes,
    productDiscounts,
    products,
    productsToColors,
    productsToSizes,
    productsToDiscounts,
    productInventories,
    productsToCategories,
    sellingPoints,
    wilayas,
    cities,
    users,
    wilayaTarif
} from "@/drizzle/schema";
import {
    productCategorySeed,
    productBrandSeed,
    productColorSeed,
    productSizeSeed,
    productDiscountSeed,
    sellingPointsSeed,
    admin,
} from "@/lib/data-placeholders";
import { wilayat } from "@/lib/unique_wilayas";
import { citiyat } from "@/lib/communes";
import { tarifs } from "@/lib/tarifs"
import { v4 as uuidv4 } from "uuid";
import { db } from "@/drizzle/db";
import bcrypt from 'bcryptjs';




const getAdminWithHashedPassword = async () => {
    return await Promise.all(
        admin.map(async (user) => ({
            ...user,
            password: await bcrypt.hash(user.password, 10),
        }))
    );
};

async function seed() {
    console.log("Seeding database...");

    const insertedProductCategories = await db
        .insert(productCategories)
        .values(productCategorySeed)
        .onConflictDoNothing()
        .returning();
    const insertedProductBrands = await db
        .insert(productBrands)
        .values(productBrandSeed)
        .onConflictDoNothing()
        .returning();
    const insertedProductColors = await db
        .insert(productColors)
        .values(productColorSeed)
        .onConflictDoNothing()
        .returning();
    const insertedProductSizes = await db
        .insert(productSizes)
        .values(productSizeSeed)
        .onConflictDoNothing()
        .returning();
    const insertedProductDiscounts = await db
        .insert(productDiscounts)
        .values(productDiscountSeed)
        .onConflictDoNothing()
        .returning();

    const productSeed = [
        {
            id: uuidv4(),
            name: "قميص كلاسيكي أبيض",
            description: "قميص أبيض مصنوع من القطن، مثالي للمناسبات الرسمية وغير الرسمية.",
            price: 3500,
            brandId: insertedProductBrands[0].id,
        },
        {
            id: uuidv4(),
            name: "جلابية سوداء أنيقة",
            description: "جلابية بتصميم شرعي تقليدي مريحة بأقمشة عالية الجودة.",
            price: 5500,
            brandId: insertedProductBrands[3].id,
        },
        {
            id: uuidv4(),
            name: "عباءة نسائية مطرزة",
            description: "عباءة سوداء مع تطريز ذهبي أنيق، مثالية للمناسبات.",
            price: 8000,
            brandId: insertedProductBrands[1].id,
        },
        {
            id: uuidv4(),
            name: "إسدال صلاة رمادي",
            description: "إسدال مريح مصنوع من قماش خفيف للصلوات اليومية.",
            price: 2500,
            brandId: insertedProductBrands[4].id,
        },
        {
            id: uuidv4(),
            name: "سروال شرعي بني",
            description: "سروال فضفاض مريح يناسب الاحتشام والأناقة.",
            price: 3000,
            brandId: insertedProductBrands[5].id,
        },
    ];
    

    const insertedProducts = await db
        .insert(products)
        .values(productSeed)
        .onConflictDoNothing()
        .returning();

    const productCategoryLinks = [
        { productId: insertedProducts[0].id, categoryId: insertedProductCategories[0].id },
        { productId: insertedProducts[0].id, categoryId: insertedProductCategories[6].id },
        { productId: insertedProducts[1].id, categoryId: insertedProductCategories[1].id },
        { productId: insertedProducts[2].id, categoryId: insertedProductCategories[2].id },
        { productId: insertedProducts[3].id, categoryId: insertedProductCategories[3].id },
        { productId: insertedProducts[4].id, categoryId: insertedProductCategories[6].id },
    ];
    
    await db.insert(productsToCategories).values(productCategoryLinks).onConflictDoNothing();
    
    const productColorLinks = insertedProducts.flatMap((product, index) => {
        const colors =
            index % 2 === 0
                ? [insertedProductColors[0].id] // Single color for even-indexed products
                : [insertedProductColors[1].id, insertedProductColors[2].id]; // Multiple colors for odd-indexed products
    
        return colors.map((colorId, colorIndex) => ({
            productId: product.id,
            colorId,
            isMain: colorIndex === 0, // Set the first color as the main color
        }));
    });
    
    await db.insert(productsToColors).values(productColorLinks).onConflictDoNothing();    

    const productSizeLinks = insertedProducts.flatMap((product) => {
        return insertedProductSizes.map((size) => ({
            productId: product.id,
            sizeId: size.id,
        }));
    });
    await db.insert(productsToSizes).values(productSizeLinks).onConflictDoNothing();

    const productDiscountLinks = insertedProducts.map((product, index) => ({
        productId: product.id,
        discountId: insertedProductDiscounts[index % insertedProductDiscounts.length].id,
    }));
    await db.insert(productsToDiscounts).values(productDiscountLinks).onConflictDoNothing();

    const productInventoriesSeed = insertedProducts.map((product) => ({
        productId: product.id,
        quantity: Math.floor(Math.random() * 50) + 10, // Random quantity between 10 and 50
    }));
    await db.insert(productInventories).values(productInventoriesSeed).onConflictDoNothing();
    await db.insert(sellingPoints).values(sellingPointsSeed).onConflictDoNothing();
    await db.insert(wilayas).values(wilayat);
    await db.insert(cities).values(citiyat);
    const convertedTarifs = tarifs.map(t => ({
        ...t,
        tarif: Number(t.tarif),
        tarifStopdesk: Number(t.tarifStopdesk)
    }));
    await db.insert(wilayaTarif).values(convertedTarifs);


    const adminWithHashedPassword = await getAdminWithHashedPassword();

    await db.insert(users).values(adminWithHashedPassword);

    console.log("Seeding completed!");
}

seed().catch((error) => {
    console.error("Error seeding database:", error);
});
