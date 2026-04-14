"use client";

import ShopCardComponent from "../../../components/shop/ShopCardComponent";
import SidebarFilterComponent from "../../../components/shop/SidebarFilterComponent";
import { products } from "../../../data/mockData";

export default function ShopPage() {
  
  return (
    <div className="flex flex-row mx-30 mt-10 gap-20">
      <SidebarFilterComponent />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((item) => (
          <ShopCardComponent key={item.productId || item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
