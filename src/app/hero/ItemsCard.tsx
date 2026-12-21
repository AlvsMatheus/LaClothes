import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProdutosTipos } from "../types/index";

interface CardItemType {
  item: ProdutosTipos;
}

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const ItemsCard = ({ item }: CardItemType) => {
  return (
    <article className="card-item group flex h-[500px] w-[300px] flex-col overflow-hidden rounded-2xl border border-ink-light/10 bg-surface-base text-ink-light transition-colors duration-300 hover:border-ink-light/30">
      <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-light">
        <Image
          src={item.imgPath}
          alt={item.nome}
          fill
          sizes="300px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex min-h-25 items-center gap-3 border-t border-ink-light/10 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-pretty text-sm font-medium leading-snug text-ink-secondary">
            {item.nome}
          </p>
          <p className="storefront-light-text mt-1.5 text-lg font-semibold tabular-nums">
            {priceFormatter.format(item.price)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="storefront-light-text grid size-9 shrink-0 place-items-center rounded-full border border-ink-light/15 transition-colors duration-300 group-hover:bg-ink-light group-hover:text-surface-base"
        >
          <ArrowUpRight size={17} />
        </span>
      </div>
    </article>
  );
};

export default ItemsCard;
