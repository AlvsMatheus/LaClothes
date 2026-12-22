import { ProdutosTipos } from "@/app/types";
import { auth, db } from "@/app/config/config-firebase";
import { doc, increment, setDoc } from "firebase/firestore";
import type { DocumentReference } from "firebase/firestore";
import { useRouter } from "next/navigation"; 
import { useEffect, useState } from "react";

const useBuyCard = (produto: ProdutosTipos) => {
    const router = useRouter(); 
    const [showNotification, setShowNotification] = useState(false);

    const addToCart = async (productRef: DocumentReference) => {
    await setDoc(
        productRef,
        {
          ...produto,
          quantity: increment(1),
          addedAt: new Date(),
        },
        { merge: true }
      );
  }


  const handleBuyNow = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Você precisa estar logado para comprar");
      return;
    }
    try {
      const itemRef = doc(db, "users", user.uid, "cart", produto.id);
  
      await addToCart(itemRef)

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
      const itemRef = doc(db, "users", user.uid, "cart", produto.id);

      await addToCart(itemRef)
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

