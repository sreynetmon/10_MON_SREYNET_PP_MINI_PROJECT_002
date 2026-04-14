import React from 'react'

export default function SidebarFilterComponent(
    {priceRange,
    setPriceRange,
    selectedCategory,
    setSelectedCategory
} ) {
   return (
    <div className="rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-bold text-gray-900">Filters</h2>
        <button  onClick={() => {
          setPriceRange(300);
          setSelectedCategory("All");
        }} className="text-xs font-medium text-gray-400 hover:text-gray-900">
          Reset filters
        </button>
      </div>

      <div className="mb-8">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
          Price Range
        </h3>
        <p className="text-sm font-bold text-gray-900">$0 — {priceRange}</p>
        <input 
          type="range" 
          className="w-full accent-gray-900 mt-4" 
          min="0" 
          max="300" 
          value={priceRange} 
          onChange={(e) => setPriceRange(Number(e.target.value))}
        />
        <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400">
          <span>$0</span>
          <span>$300</span>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
          Quick Select
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {[50, 100, 150].map((val) => (
            <button key={val} 
            onClick={()=>setPriceRange(val)}
            className="rounded-xl border border-gray-100 py-2 text-[11px] font-bold text-gray-600 hover:bg-gray-50">
              Under ${val}
            </button>
          ))}
          <button 
            onClick={() => setPriceRange(300)}
            className={`rounded-xl border py-2 text-[11px] font-bold transition-colors ${
              priceRange === 300 
              ? "bg-gray-900 text-white border-gray-900" 
              : "border-gray-100 text-gray-600 hover:bg-gray-50"
            }`}
          >
            All prices
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
          Categories
        </h3>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer">
            <input 
              type="checkbox" 
              checked={selectedCategory === "Skincare"}
              onChange={() => setSelectedCategory(selectedCategory === "Skincare" ? "All" : "Skincare")}
              className="rounded border-gray-300 text-lime-500 focus:ring-lime-500 cursor-pointer" 
            />
            Skincare
          </label>
          <span className="rounded bg-gray-50 px-2 py-0.5 text-[10px] font-bold text-gray-400">3</span>
        </div>
        <p className="mt-6 text-[10px] text-gray-400 italic">Select none to include all categories.</p>
      </div>
    </div>
  );
}
