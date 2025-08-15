'use server'
// import { or, like, eq } from 'drizzle-orm';
import { products } from "@/drizzle/schema/product/products";
import { and, desc, eq, exists, inArray, like, lte, ne, or, sql } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { productBrands, productCategories, productColors, productSizes, productsToCategories, productsToColors, productsToSizes } from '@/drizzle/schema';

export type TProductWithAll = Awaited<
    ReturnType<typeof getProductById>
>;

export async function getProductById(id: string) {
    return db.query.products.findFirst({
        where: (product, { eq }) => eq(product.id, id),
        with: {
            brand: true,
            productsToDiscounts: { with: { discount: true } },
            productsToCategories: { with: { category: true } },
            productsToColors: { with: { images: true, color: true } },
            productsToSizes: { with: { size: true } },
        }
    }) ?? null;
}

export type TSearchProductResults = Awaited<
    ReturnType<typeof searchProducts>
>;

export async function searchProducts(term: string) {
    return db.query.products.findMany({
        where: (product, { like, or, exists, and, eq }) => 
            or(
                like(sql`LOWER(${product.name})`, `%${term.toLowerCase()}%`),
                like(sql`LOWER(${product.description})`, `%${term.toLowerCase()}%`),

                exists(
                    db.select()
                        .from(productBrands)
                        .where(
                            and(
                                eq(productBrands.id, product.brandId),
                                or(
                                    like(sql`LOWER(${productBrands.name})`, `%${term.toLowerCase()}%`),
                                    like(sql`LOWER(${productBrands.description})`, `%${term.toLowerCase()}%`)
                                )
                            )
                        )
                ),

                exists(
                    db.select()
                        .from(productsToCategories)
                        .innerJoin(productCategories, eq(productsToCategories.categoryId, productCategories.id))
                        .where(
                            and(
                                eq(productsToCategories.productId, product.id),
                                or(
                                    like(sql`LOWER(${productCategories.name})`, `%${term.toLowerCase()}%`),
                                    like(sql`LOWER(${productCategories.description})`, `%${term.toLowerCase()}%`)
                                )
                            )
                        )
                ),
                exists(
                    db.select()
                        .from(productsToColors)
                        .innerJoin(productColors, eq(productsToColors.colorId, productColors.id))
                        .where(
                            and(
                                eq(productsToColors.productId, product.id),
                                like(sql`LOWER(${productColors.name})`, `%${term.toLowerCase()}%`)
                            )
                        )
                ),
                exists(
                    db.select()
                        .from(productsToSizes)
                        .innerJoin(productSizes, eq(productsToSizes.sizeId, productSizes.id))
                        .where(
                            and(
                                eq(productsToSizes.productId, product.id),
                                like(sql`LOWER(${productSizes.name})`, `%${term.toLowerCase()}%`)
                            )
                        )
                )
            ),
        with: {
            brand: true,
            productsToCategories: { with: { category: true } },
            productsToColors: { with: { color: true, images: true } },
            productsToSizes: { with: { size: true } },
        },
        limit: 6,
    });
}

export async function getTotalProductsCount(
    term: string,
    brand: string,
    category: string,
    size: string,
    price: number | string
) {
    const conditions = [
        or(
            like(products.name, `%${term}%`),
            like(products.description, `%${term}%`),
            exists(
                db.select()
                    .from(productBrands)
                    .where(and(
                        eq(productBrands.id, products.brandId),
                        or(
                            like(productBrands.name, `%${term}%`),
                            like(productBrands.description, `%${term}%`)
                        )
                    ))
            ),
            exists(
                db.select()
                    .from(productsToCategories)
                    .innerJoin(productCategories, eq(productsToCategories.categoryId, productCategories.id))
                    .where(and(
                        eq(productsToCategories.productId, products.id),
                        or(
                            like(productCategories.name, `%${term}%`),
                            like(productCategories.description, `%${term}%`)
                        )
                    ))
            ),
            exists(
                db.select()
                    .from(productsToColors)
                    .innerJoin(productColors, eq(productsToColors.colorId, productColors.id))
                    .where(and(
                        eq(productsToColors.productId, products.id),
                        like(productColors.name, `%${term}%`)
                    ))
            ),
            exists(
                db.select()
                    .from(productsToSizes)
                    .innerJoin(productSizes, eq(productsToSizes.sizeId, productSizes.id))
                    .where(and(
                        eq(productsToSizes.productId, products.id),
                        like(productSizes.name, `%${term}%`)
                    ))
            )
        )
    ];

    if (brand) {
        conditions.push(
            exists(
                db.select()
                    .from(productBrands)
                    .where(and(
                        eq(productBrands.id, products.brandId),
                        eq(productBrands.name, brand)
                    ))
            )
        );
    }

    if (category) {
        conditions.push(
            exists(
                db.select()
                    .from(productsToCategories)
                    .innerJoin(productCategories, eq(productsToCategories.categoryId, productCategories.id))
                    .where(and(
                        eq(productsToCategories.productId, products.id),
                        eq(productCategories.name, category)
                    ))
            )
        );
    }

    if (size) {
        conditions.push(
            exists(
                db.select()
                    .from(productsToSizes)
                    .innerJoin(productSizes, eq(productsToSizes.sizeId, productSizes.id))
                    .where(and(
                        eq(productsToSizes.productId, products.id),
                        eq(productSizes.name, size)
                    ))
            )
        );
    }

    if (price) {
        const priceNumber = Number(price);
        if (!isNaN(priceNumber)) {
            conditions.push(lte(products.price, priceNumber));
        }
    }

    const result = await db
        .select({ count: sql<number>`count(*)` })
        .from(products)
        .where(and(...conditions));

    return result[0].count;
}

export type TTotalSearchResults = Awaited<
    ReturnType<typeof getProductPages>
>;

export async function getProductPages(
    term: string,
    page: number,
    brand: string,
    category: string,
    size: string,
    price: number | string
) {
    const totalProducts = await getTotalProductsCount(term, brand, category, size, price);
    const totalPages = Math.ceil(totalProducts / 10);

    const searchedProducts = await db.query.products.findMany({
        where: (product, { like, or, exists, and, eq, lte }) => {
            const orConditions = or(
                like(sql`LOWER(${product.name})`, `%${term.toLowerCase()}%`),
                like(sql`LOWER(${product.description})`, `%${term.toLowerCase()}%`),
                exists(
                    db.select()
                        .from(productBrands)
                        .where(
                            and(
                                eq(productBrands.id, product.brandId),
                                or(
                                    like(sql`LOWER(${productBrands.name})`, `%${term.toLowerCase()}%`),
                                    like(sql`LOWER(${productBrands.description})`, `%${term.toLowerCase()}%`)
                                )
                            )
                        )
                ),
                exists(
                    db.select()
                        .from(productsToCategories)
                        .innerJoin(productCategories, eq(productsToCategories.categoryId, productCategories.id))
                        .where(
                            and(
                                eq(productsToCategories.productId, product.id),
                                or(
                                    like(sql`LOWER(${productCategories.name})`, `%${term.toLowerCase()}%`),
                                    like(sql`LOWER(${productCategories.description})`, `%${term.toLowerCase()}%`)
                                )
                            )
                        )
                ),
                exists(
                    db.select()
                        .from(productsToColors)
                        .innerJoin(productColors, eq(productsToColors.colorId, productColors.id))
                        .where(
                            and(
                                eq(productsToColors.productId, product.id),
                                like(sql`LOWER(${productColors.name})`, `%${term.toLowerCase()}%`)
                            )
                        )
                ),
                exists(
                    db.select()
                        .from(productsToSizes)
                        .innerJoin(productSizes, eq(productsToSizes.sizeId, productSizes.id))
                        .where(
                            and(
                                eq(productsToSizes.productId, product.id),
                                like(sql`LOWER(${productSizes.name})`, `%${term.toLowerCase()}%`)
                            )
                        )
                )
            );

            const filterConditions = [];
            if (brand) {
                filterConditions.push(
                    exists(
                        db.select()
                            .from(productBrands)
                            .where(
                                and(
                                    eq(productBrands.id, product.brandId),
                                    eq(productBrands.name, brand)
                                )
                            )
                    )
                );
            }

            if (category) {
                filterConditions.push(
                    exists(
                        db.select()
                            .from(productsToCategories)
                            .innerJoin(productCategories, eq(productsToCategories.categoryId, productCategories.id))
                            .where(
                                and(
                                    eq(productsToCategories.productId, product.id),
                                    eq(productCategories.name, category)
                                )
                            )
                    )
                );
            }

            if (size) {
                filterConditions.push(
                    exists(
                        db.select()
                            .from(productsToSizes)
                            .innerJoin(productSizes, eq(productsToSizes.sizeId, productSizes.id))
                            .where(
                                and(
                                    eq(productsToSizes.productId, product.id),
                                    eq(productSizes.name, size)
                                )
                            )
                    )
                );
            }

            if (price) {
                const priceNumber = Number(price);
                if (!isNaN(priceNumber)) {
                    filterConditions.push(lte(product.price, priceNumber));
                }
            }

            return filterConditions.length ? and(orConditions, ...filterConditions) : orConditions;
        },
        with: {
            brand: true,
            productsToCategories: { with: { category: true } },
            productsToColors: { with: { images: true, color: true } },
            productsToSizes: { with: { size: true } },
            productsToDiscounts: { with: { discount: true } },
        },
        orderBy: desc(products.createdAt),
        limit: 12,
        offset: (page - 1) * 10,
    });

    return {
        searchedProducts,
        totalPages,
        currentPage: page,
        totalProducts
    };
}


export type TRecentProducts = Awaited<
    ReturnType<typeof getRecentProducts>
>;
export type TRecentProduct = TRecentProducts extends Array<infer U> ? U : never;

export async function getRecentProducts(limit: number = 20) {
    return db.query.products.findMany({
        where: (products, {eq}) => eq(products.showOnHome, true),
        limit,
        with: {
            productsToDiscounts: { with: { discount: true },
            },
            brand: true,
            productsToColors: {
                with: {
                    images: true
                }
            },
            productsToCategories: {
                with: {
                    category: true
                }
            }
        },
        orderBy: desc(products.createdAt),
    }) ?? null;
}


export type TSameBrandProducts = Awaited<ReturnType<typeof getSameBrandProducts>>;
export type TSameBrandProduct = TSameBrandProducts extends Array<infer U> ? U : never;

export async function getSameBrandProducts(brandId: string, id: string, limit: number = 20) {
    return db.query.products.findMany({
        where: (products, { eq, and, ne }) =>
            and(eq(products.brandId, brandId), ne(products.id, id)),
        limit,
        with: {
            productsToDiscounts: {
                with: {
                    discount: true,
                },
            },
            brand: true,
            productsToColors: {
                with: {
                    images: true
                }
            },
            productsToCategories: {
                with: {
                    category: true
                }
            }
        },
        orderBy: desc(products.createdAt),
    }) ?? [];
}


export async function getSameCategoryProducts(
    categoryIds: string[],
    productId: string,
    limit: number = 20
) {

    // Then find products that share any of these categories (excluding the current product)
    return db.query.products.findMany({
        where: and(
        ne(products.id, productId),
        inArray(
            products.id,
            db.select({ id: productsToCategories.productId })
            .from(productsToCategories)
            .where(inArray(productsToCategories.categoryId, categoryIds))
        )
        ),
        limit,
        with: {
        productsToDiscounts: {
            with: {
            discount: true,
            },
        },
        brand: true,
        productsToColors: {
            with: {
            color: true,
            images: true
            }
        },
        productsToCategories: {
            with: {
            category: true
            }
        }
        },
        orderBy: desc(products.createdAt),
    }) ?? [];
}

export type TProductWithImages = Awaited<
    ReturnType<typeof getProductsWithImages>
>;

export const getProductsWithImages = async()=>{
    try{
        const products = await db.query.products.findMany({
            with: {
                productsToColors: {
                    with: {
                        images:true
                    }
                },
                productsToDiscounts: {
                    with: {
                        discount: true
                    }
                },
            }
        })
        return products
    } catch {
        console.log('problem fetching products with images in admin order edit form');
    }
} 
