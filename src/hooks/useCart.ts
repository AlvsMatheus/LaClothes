import { Product } from '@/app/cart/index'
import { db } from '../app/config/config-firebase'
import { doc, updateDoc, deleteDoc } from 'firebase/firestore'

const useCart = ({ item, userId }: Product) => {
    const handleIncrease = async ( ) => {
    const itemRef = doc(db, "users", userId, "cart", item.id)
    await updateDoc(itemRef, {
      quantity: item.quantity + 1,
    })
  }

  const handleDecrease = async () => {
    const itemRef = doc(db, "users", userId, "cart", item.id)
    if (item.quantity > 1) {
      await updateDoc(itemRef, {
        quantity: item.quantity - 1,
      })
    } else {   
      await deleteDoc(itemRef)
    }
  }

  const handleDelete = async () => {
    const itemRef = doc(db, "users", userId, "cart", item.id )
    await deleteDoc(itemRef)
  }
    return {
        handleIncrease,
        handleDecrease,
        handleDelete
    }
}

export default useCart

