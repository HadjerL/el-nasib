import { persist } from "zustand/middleware"
import { create } from "zustand"
import { Product } from "../type"

interface State {
    cart: Product[]
    totalItems: number
    totalPrice: number
    isDrawerOpen: boolean
}

interface Actions {
    addToCart: (item: Product, quantity: number) => void
    removeFromCart: (item: Product) => void
    removeQuantityFromCart: (item: Product, quantity: number) => void
    clearCart: () => void 
    toggleDrawer: (isOpen?: boolean) => void
}

const INITIAL_STATE: State = {
    cart: [],
    totalItems: 0,
    totalPrice: 0,
    isDrawerOpen: false,
}

export const useCartStore = create(
    persist<State & Actions>(
        (set, get) => ({
            cart: INITIAL_STATE.cart,
            totalItems: INITIAL_STATE.totalItems,
            totalPrice: INITIAL_STATE.totalPrice,
            isDrawerOpen: INITIAL_STATE.isDrawerOpen,
            toggleDrawer: (isOpen?: boolean) => { // Add this action
                set(state => ({
                    isDrawerOpen: isOpen !== undefined ? isOpen : !state.isDrawerOpen
                }))
            },
            addToCart: (product: Product, quantity: number) => {
                const cart = get().cart
                const cartItem = cart.find(
                    item => item.id === product.id 
                    && item.size === product.size 
                    && item.color === product.color
                )
                
                if (cartItem) {
                    const updatedCart = cart.map(item =>
                        item.id === product.id 
                        && item.size === product.size 
                        && item.color === product.color
                            ? { ...item, quantity: (item.quantity as number) + quantity }
                            : item
                    )
                    set(state => ({
                        cart: updatedCart,
                        totalItems: state.totalItems + quantity,
                        totalPrice: state.totalPrice + product.price * quantity,
                    }))
                } else {
                    const updatedCart = [...cart, { ...product, quantity: quantity }]
                
                    set(state => ({
                        cart: updatedCart,
                        totalItems: state.totalItems + quantity,
                        totalPrice: state.totalPrice + product.price * quantity, 
                    }))
                }
            },
            removeFromCart: (product: Product) => {
                const cart = get().cart
                const cartItem = cart.find(
                    item => item.id === product.id 
                    && item.size === product.size 
                    && item.color === product.color
                )
                const quantity = cartItem?.quantity ?? 0
                const price = cartItem?.price ?? 0
                set(state => ({
                    cart: state.cart.filter(
                        item => item.id !== product.id 
                        || item.size !== product.size 
                        || item.color !== product.color
                    ),
                    totalItems: Math.max(state.totalItems - quantity, 0),
                    totalPrice: Math.max(state.totalPrice - price * quantity, 0),
                }))
            },
            removeQuantityFromCart: (product: Product, quantity: number) => {
                const cart = get().cart
                const cartItem = cart.find(
                    item => item.id === product.id 
                    && item.size === product.size 
                    && item.color === product.color
                )

                if (cartItem) {
                    if ((cartItem.quantity as number) > quantity) {
                        const updatedCart = cart.map(item =>
                            item.id === product.id 
                            && item.size === product.size 
                            && item.color === product.color
                                ? { ...item, quantity: (item.quantity as number) - quantity }
                                : item
                        )
                        set(state => ({
                            cart: updatedCart,
                            totalItems: state.totalItems - quantity,
                            totalPrice: state.totalPrice - product.price * quantity,
                        }))
                    } else {
                        // If quantity to remove is greater than or equal to current quantity, remove the item
                        set(state => ({
                            cart: state.cart.filter(
                                item => item.id !== product.id 
                                || item.size !== product.size 
                                || item.color !== product.color
                            ),
                            totalItems: Math.max(state.totalItems - (cartItem.quantity as number), 0),
                            totalPrice: Math.max(state.totalPrice - (cartItem.price as number) * (cartItem.quantity as number), 0),
                        }))
                    }
                }
            },
            clearCart: () => {
                set(() => ({
                    cart: INITIAL_STATE.cart,
                    totalItems: INITIAL_STATE.totalItems,
                    totalPrice: INITIAL_STATE.totalPrice,
                }))
            },
        }),
        {
            name: 'nasibStorage',
        }
    )
)
