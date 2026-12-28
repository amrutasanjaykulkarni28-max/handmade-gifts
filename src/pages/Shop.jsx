import { useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/productGrid";
import products from "../data/Products.js";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";

function Shop() {

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [sortBy, setSortBy] = useState("default");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [searchItem, setSearchItem] = useState("");

    const navigate = useNavigate();

    // Category Filter
    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((item) => item !== category)
                : [...prev, category]
        );
    };

    // Reset Filters
    const handleReset = () => {
        setSelectedCategories([]);
        setSortBy("default");
        setMinPrice("");
        setMaxPrice("");
        setSearchItem("");
    };

    // Filter Products
    const filteredProducts = products.filter((product) => {

        const categoryMatch =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        const minMatch =
            minPrice === "" || product.price >= Number(minPrice);

        const maxMatch =
            maxPrice === "" || product.price <= Number(maxPrice);

        const searchMatch =
            product.name.toLowerCase().includes(searchItem.toLowerCase());

        return categoryMatch && minMatch && maxMatch && searchMatch;
    });

    // Sort Products
    const sortedProducts = [...filteredProducts].sort((a, b) => {

        if (sortBy === "low-high") {
            return a.price - b.price;
        }

        if (sortBy === "high-low") {
            return b.price - a.price;
        }

        return 0;
    });

    // Add To Cart
    const handleAddToCart = (product) => {

        let cart = JSON.parse(localStorage.getItem("handmadeCart")) || [];

        const existingProduct = cart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            cart = cart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

        } else {

            cart.push({ ...product, quantity: 1 });

        }

        localStorage.setItem("handmadeCart", JSON.stringify(cart));

        navigate("/cart");
    };

    return (

        <div className="container py-5">

            {/* Page Heading */}
            <h2 className="mb-4 text-center">
                Our Products
            </h2>

            {/* Search Bar */}
            <div className="row mb-4">

                <div className="col-md-6 mx-auto">

                    <SearchBar
    searchTerm={searchItem}
    onSearchChange={setSearchItem}
/>

                </div>

            </div>

            <div className="row">

                {/* Filter Sidebar */}
                <div className="col-md-3 mb-4">

                    <FilterSidebar
                        selectedCategories={selectedCategories}
                        onCategoryChange={handleCategoryChange}
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                        onReset={handleReset}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onMinPriceChange={setMinPrice}
                        onMaxPriceChange={setMaxPrice}
                    />

                </div>

                {/* Products Section */}
                <div className="col-md-9">

                    {sortedProducts.length > 0 ? (

                        <ProductGrid
                            products={sortedProducts}
                            onAddToCart={handleAddToCart}
                            onViewDetails={(id) =>
                                navigate(`/product/${id}`)
                            }
                        />

                    ) : (

                        <div className="col-12 text-center py-5">

                            <h4>No Products Found</h4>

                            <p>
                                Try changing your search or filters.
                            </p>

                            <button
                                className="btn btn-brand"
                                onClick={handleReset}
                            >
                                Reset Filters
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Shop;