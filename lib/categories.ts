import { allProducts } from "@/lib/products";
import { slugify } from "@/lib/format";

const COVER: Record<string, string> = {
  "Âm thanh": "https://images.unsplash.com/photo-1518441902117-f26f88fbead1?q=80&w=1600&auto=format&fit=crop",
  "Nhà thông minh": "https://images.unsplash.com/photo-1584624275493-5984992b5fd2?q=80&w=1600&auto=format&fit=crop",
  "PC Gear": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop",
  "Điện thoại": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1600&auto=format&fit=crop",
  "Laptop": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop",
  "Máy ảnh": "https://images.unsplash.com/photo-1519183071298-a2962eade1c3?q=80&w=1600&auto=format&fit=crop",
  "Đồ gia dụng": "https://images.unsplash.com/photo-1586201375754-1421e0aa2ff7?q=80&w=1600&auto=format&fit=crop",
  "Làm đẹp": "https://images.unsplash.com/photo-1585238342028-4bbc2c1f76f9?q=80&w=1600&auto=format&fit=crop",
  "Thời trang": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
  "Thể thao": "https://images.unsplash.com/photo-1546484959-f9a53db89f3b?q=80&w=1600&auto=format&fit=crop",
  "Phụ kiện xe": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
  "Mẹ & Bé": "https://images.unsplash.com/photo-1617957771979-6e3874ca7c44?q=80&w=1600&auto=format&fit=crop",
  "Sách": "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop",
  "Thiết bị mạng": "https://images.unsplash.com/photo-1585079779834-4f2f0b3f6a43?q=80&w=1600&auto=format&fit=crop",
  "Gaming": "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop"
};

export async function categoriesDetailed() {
  const products = await allProducts();
  const map = new Map<string, number>();
  for (const p of products) map.set(p.category, (map.get(p.category) || 0) + 1);
  const categories = Array.from(map.entries()).map(([name, count]) => ({
    name,
    slug: slugify(name),
    count,
    image: COVER[name] || "https://images.unsplash.com/photo-1526178612674-4f3445c9c1da?q=80&w=1600&auto=format&fit=crop"
  }));
  categories.sort((a,b)=> a.name.localeCompare(b.name, 'vi'));
  return categories;
}
