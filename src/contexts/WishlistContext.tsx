import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { supabase, WishlistItem, Product } from '../lib/supabase';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlistItems: (WishlistItem & { products: Product })[];
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  loadWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState<(WishlistItem & { products: Product })[]>([]);

  const loadWishlist = async () => {
    if (!user) {
      setWishlistItems([]);
      return;
    }

    const { data, error } = await supabase
      .from('wishlist_items')
      .select('*, products(*)')
      .eq('user_id', user.id);

    if (!error && data) {
      setWishlistItems(data as (WishlistItem & { products: Product })[]);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, [user]);

  const addToWishlist = async (productId: string) => {
    if (!user) {
      alert('Please sign in to add items to wishlist');
      return;
    }

    const { error } = await supabase
      .from('wishlist_items')
      .insert({ user_id: user.id, product_id: productId });

    if (!error) {
      await loadWishlist();
    }
  };

  const removeFromWishlist = async (productId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', user.id)
      .eq('product_id', productId);

    if (!error) {
      await loadWishlist();
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlistItems.some(item => item.product_id === productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist, loadWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
