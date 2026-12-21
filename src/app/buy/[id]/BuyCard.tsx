"use client";

import { auth, db } from "@/app/config/config-firebase";
import { doc, setDoc } from "firebase/firestore";
import { ProdutosTipos } from "@/app/types";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; 
import icons from ".";

interface cardItem {
  produto: ProdutosTipos;
}

const BuyCard = ({ produto }: cardItem) => {
  const router = useRouter(); 
  const [showNotification, setShowNotification] = useState(false);


  // Fluxo de COMPRA IMEDIATA: Adiciona e Redireciona APÓS confirmação do Firebase.
  const handleBuyNow = async (produto: ProdutosTipos) => {
    const user = auth.currentUser;
    if (!user) {
      alert("Você precisa estar logado para comprar");
      return;
    }
    try {
      const itemRef = doc(db, "users", user.uid, "cart", produto.id);
      await setDoc(
        itemRef,
        {
          ...produto,
          quantity: 1,
          addedAt: new Date(),
        },
        { merge: true }
      );
      
      console.log("Produto adicionado. Redirecionando para o carrinho...");

      // Redirecionamento seguro: SÓ acontece após o await ser completado.
      router.push("/cart"); 
      
    } catch (err) {
      console.error(err);
      alert("Ocorreu um erro ao processar a compra imediata.");
    }
  };

  // Fluxo ADICIONAR AO CARRINHO: Apenas adiciona e mostra notificação.
  const handleAddToCart = async (produto: ProdutosTipos) => {
    const user = auth.currentUser;
    if (!user) {
      alert("Você precisa estar logado para adicionar ao carrinho");
      return;
    }
    try {
      const itemRef = doc(db, "users", user.uid, "cart", produto.id);
      await setDoc(
        itemRef,
        {
          ...produto,
          quantity: 1,
          addedAt: new Date(),
        },
        { merge: true }
      ); 
      console.log("Produto adicionado ao carrinho");
      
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

  return (
    <article className="relative mx-auto w-full max-w-6xl rounded-[2rem] bg-surface-panel text-ink-light">
      <Link
        href="/"
        className="absolute right-0 top-0 flex items-center gap-2 rounded-bl-3xl bg-surface-base px-5 py-3 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-light focus-visible:outline-2 focus-visible:outline-accent"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Voltar
      </Link>

      <div role="status" className="fixed bottom-5 right-5 z-50">
        {showNotification && (
          <p className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-surface-panel px-4 py-3 text-sm text-ink-light shadow-xl">
            <Image src={icons.check} alt="" width={28} height={28} />
            Item adicionado ao carrinho!
          </p>
        )}
      </div>

      <div className="grid gap-6 p-4 pt-14 sm:p-6 sm:pt-14 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8 lg:gap-12 lg:p-8 lg:pt-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface-light">
          <Image
            src={produto.imgPath}
            alt={produto.nome}
            fill
            sizes="(min-width: 1200px) 580px, (min-width: 768px) 55vw, 100vw"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col gap-5 px-1 pb-2 sm:px-3 md:py-4">
          <div className="space-y-3">
            {produto.category && (
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {produto.category}
              </p>
            )}
            <h1 className="storefront-light-text text-balance break-words text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
              {produto.nome}
            </h1>
            <p className="storefront-light-text text-2xl font-semibold tabular-nums">{price}</p>
          </div>

          <p className="flex items-center gap-2 border-y border-ink-light/10 py-4 text-sm text-ink-secondary">
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${produto.stock > 0 ? "bg-accent" : "bg-ink-subtle"}`}
            />
            {produto.stock > 0 ? "Em estoque" : "Indisponível"}
          </p>

          <div className="grid gap-3">
            <button
              type="button"
              onClick={() => handleBuyNow(produto)}
              className="flex min-h-12 cursor-pointer items-center justify-between rounded-xl bg-accent px-4 font-semibold text-surface-base transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Comprar
              <ArrowUpRight size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleAddToCart(produto)}
              className="flex min-h-12 cursor-pointer items-center justify-between storefront-light-text rounded-xl border border-ink-light/20 px-4 font-medium transition-colors hover:bg-ink-light/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Adicionar ao carrinho
              <ShoppingBag size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BuyCard;
