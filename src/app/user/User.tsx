"use client";

import { useEffect, useState } from "react";
import type { User as FirebaseUser } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";
import { ArrowUpRight, LockKeyhole, Mail, ShoppingBag } from "lucide-react";
import Link from "next/link";
import useAuth from "@/hooks/useAuth";
import { db } from "../config/config-firebase";
import Sign from "../sign/Sign";

const settings = [
  { title: "Trocar e-mail", icon: Mail },
  { title: "Alterar senha", icon: LockKeyhole },
];

type CartStatus = { status: "loading" | "error" } | { status: "ready"; count: number };

function Profile({ user }: { user: FirebaseUser }) {
  const [cart, setCart] = useState<CartStatus>({ status: "loading" });
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);
  const googleAccount = user.providerData.find(({ providerId }) => providerId === "google.com");
  const name = user.displayName || googleAccount?.displayName || "Minha conta";
  const photo = googleAccount?.photoURL || user.photoURL;
  const initials = (user.displayName || googleAccount?.displayName || user.email || "LC")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const providers = user.providerData.map(({ providerId }) => {
    if (providerId === "google.com") return "Google";
    if (providerId === "password") return "E-mail e senha";
    return providerId;
  });

  useEffect(() => {
    const cartRef = collection(db, "users", user.uid, "cart");
    return onSnapshot(
      cartRef,
      (snapshot) => setCart({ status: "ready", count: snapshot.size }),
      () => setCart({ status: "error" }),
    );
  }, [user.uid]);

  return (
    <main className="min-h-screen bg-surface-base px-4 pb-12 pt-36 text-ink-light sm:px-6 md:pt-40">
      <div className="mx-auto grid max-w-5xl gap-5">
        <header className="flex flex-col gap-5 rounded-3xl border border-ink-light/10 bg-surface-panel p-5 sm:flex-row sm:items-center sm:p-8">
          <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-surface-raised text-xl font-semibold text-accent">
            {photo?.startsWith("https://") && photo !== failedPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element -- Firebase avatar URLs come from the user's identity provider.
              <img src={photo} alt="" referrerPolicy="no-referrer" className="size-full object-cover" onError={() => setFailedPhoto(photo)} />
            ) : (
              <span aria-hidden="true">{initials}</span>
            )}
          </div>
          <div className="min-w-0">
            {name !== "Minha conta" && <p className="mb-1 text-sm text-ink-muted">Minha conta</p>}
            <h1 className="break-words text-3xl font-semibold tracking-tight">{name}</h1>
            {user.email && <p className="mt-1 break-words text-sm text-ink-muted">{user.email}</p>}
          </div>
        </header>

        <div className="grid items-start gap-5 md:grid-cols-[2fr_1fr]">
          <section className="rounded-3xl border border-ink-light/10 bg-surface-panel p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Preferências da conta</h2>
            <dl className="my-5 grid gap-4 rounded-2xl bg-surface-base p-4 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="text-sm text-ink-muted">E-mail</dt>
                <dd className="mt-1 break-words text-sm font-medium">{user.email || "Indisponível"}</dd>
                {user.email && (
                  <dd className={`mt-1 text-sm ${user.emailVerified ? "text-accent" : "text-ink-muted"}`}>
                    {user.emailVerified ? "Verificado" : "Pendente de verificação"}
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Método de acesso</dt>
                <dd className="mt-1 text-sm font-medium">{providers.join(", ") || "Indisponível"}</dd>
              </div>
            </dl>
            <ul className="divide-y divide-white/10 border-t border-ink-light/10">
              {settings.map(({ title, icon: Icon }) => (
                <li key={title} className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Icon size={17} aria-hidden="true" className="text-ink-muted" />
                    {title}
                  </span>
                  <span className="text-sm text-ink-muted">Em breve</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-ink-light/10 bg-surface-panel p-5 sm:p-7">
            <h2 className="flex items-center gap-3 text-xl font-semibold">
              <ShoppingBag size={20} aria-hidden="true" className="text-accent" />
              Carrinho
            </h2>
            <p role="status" className="mt-4 text-sm text-ink-secondary">
              {cart.status === "ready"
                ? `${cart.count} ${cart.count === 1 ? "produto diferente" : "produtos diferentes"} no carrinho`
                : cart.status === "error"
                  ? "Não foi possível consultar o carrinho."
                  : "Consultando o carrinho…"}
            </p>
            <Link href="/cart" className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-surface-base transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              Abrir carrinho
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}

export default function User() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p role="status" className="grid min-h-screen place-items-center bg-surface-base pt-30 text-ink-secondary">Carregando sua conta…</p>;
  }

  return user ? <Profile key={user.uid} user={user} /> : <Sign />;
}
