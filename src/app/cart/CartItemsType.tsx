export interface ProductCart {
    id: string,
    nome: string,
    price: string,
    imgPath: string,
    quantity: number
}

export interface Product {
    item: ProductCart
    userId: string
}