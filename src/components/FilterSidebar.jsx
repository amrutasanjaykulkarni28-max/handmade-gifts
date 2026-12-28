import { categories } from "../data/categories"


function FilterSidebar({selectedCategories ,onCategoryChange,minPrice, maxPrice, 
    onMinPriceChange, onMaxPriceChange, sortBy, onSortChange}){
    return(
        <div className=" filter-sidebar card p-3"> 
            <h2> Filter products</h2>
            <h6> Category</h6>
           {categories.map((category) => (
    <label key={category} className="d-block">
  <input
    type="checkbox"
    className="me-2"
    checked={selectedCategories.includes(category)}
    onChange={() => onCategoryChange(category)}
/>
 {category}
    </label>
   
))}
 <div className="mt-4"> 
         
    <h6>Price</h6>
 
           
    <input
        type="number"
        className="form-control mb-2"
        placeholder="Min Price"
         value= {minPrice}
          onChange = {(e) => onMinPriceChange(e.target.value)}
    />
    

    <input
        type="number"
        className="form-control"
        placeholder="Max Price"
         value={maxPrice}
onChange={(e) => onMaxPriceChange(e.target.value)}
    />
   
</div>
<div className="mt-4">
    <h6>Sort By</h6>

    <select className="form-select" value={sortBy}
onChange={(e) => onSortChange(e.target.value)}>
        <option value="">Select Option</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
    </select>
</div>
        </div>
        
    )
}
export default FilterSidebar