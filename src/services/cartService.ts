import { doc, increment, setDoc } from "firebase/firestore";
import { db } from "@/app/config/config-firebase";
import { ProdutosTipos } from "@/app/types";

   
    export const addToCart = async ( userId: string, produto: ProdutosTipos ) => {
        const itemRef = doc(db, "users", userId, "cart", produto.id);
        await setDoc(
            itemRef,
            {
              ...produto,
              quantity: increment(1),
              addedAt: new Date(),
            },
            { merge: true }
          );
      }


