import arrow from "@/assets/white-arrow.png";
import moto from "@/assets/moto.gif"
import { StaticImageData } from "next/image";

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

export interface Frete {
  id: string;
  nome: string;
  preco: string;
  prazo: string;
}


interface ImageType {
  arrow: StaticImageData
  moto: StaticImageData
}

const icons: ImageType = {
  arrow,
  moto
};


export default icons;
