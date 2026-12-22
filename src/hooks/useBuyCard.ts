import { ProdutosTipos } from "@/app/types";
import { auth } from "@/app/config/config-firebase";

import { useRouter } from "next/navigation"; 
import { useEffect, useState } from "react";
import { addToCart } from "@/services/cartService"; 

const useBuyCard = (produto: ProdutosTipos) => {
    const router = useRouter(); 
    const [showNotification, setShowNotification] = useState(false);

  const handleBuyNow = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Você precisa estar logado para comprar");
      return;
    }
    try {
      await addToCart(user.uid, produto)
  
      router.push("/cart"); 
      
    } catch (err) {
      alert("Ocorreu um erro ao processar a compra imediata.");
    }

  };

  const handleAddToCart = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Você precisa estar logado para adicionar ao carrinho");
      return;
    }

    try {


      await addToCart(user.uid, produto)
      setShowNotification(true);
      
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (showNotification) {
        const timer = setTimeout(() => setShowNotification(false), 3000);
        return () => clearTimeout(timer);
    }
  }, [showNotification]);

  const price = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(produto.price);

  return {
    price,
    showNotification,
    handleBuyNow,
    handleAddToCart
  }
}

export default useBuyCard

