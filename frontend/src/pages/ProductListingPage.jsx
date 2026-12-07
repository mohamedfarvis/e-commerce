import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';

const ProductListingPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [priceRange, setPriceRange] = useState(searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')) : 300000);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const initialCategory = searchParams.get('category') || '';

    useEffect(() => {
        const maxP = searchParams.get('maxPrice');
        if (maxP) setPriceRange(parseInt(maxP));
        else setPriceRange(300000);

        const fetchData = async () => {
            setLoading(true);
            try {
                const { data: catData } = await axios.get('http://localhost:5000/api/categories');
                setCategories(catData);

                const categoryId = searchParams.get('category');
                const searchKeyword = searchParams.get('search');
                const minP = searchParams.get('minPrice');
                const maxP = searchParams.get('maxPrice');

                let url = 'http://localhost:5000/api/products?';
                if (categoryId) url += `category=${categoryId}&`;
                if (searchKeyword) url += `keyword=${searchKeyword}&`;
                if (minP) url += `minPrice=${minP}&`;
                if (maxP) url += `maxPrice=${maxP}&`;

                const { data: prodData } = await axios.get(url);
                setProducts(prodData);
            } catch (error) {
                console.error('Error fetching products', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [searchParams]);

    const handlePriceChange = (e) => {
        const value = e.target.value;
        setPriceRange(parseInt(value));
        const newParams = new URLSearchParams(searchParams);
        newParams.set('maxPrice', value);
        setSearchParams(newParams);
    };

    const handleCategoryToggle = (catId) => {
        const newParams = new URLSearchParams(searchParams);
        if (newParams.get('category') === catId) {
            newParams.delete('category');
        } else {
            newParams.set('category', catId);
        }
        setSearchParams(newParams);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const newParams = new URLSearchParams(searchParams);
        if (searchTerm) {
            newParams.set('search', searchTerm);
        } else {
            newParams.delete('search');
        }
        setSearchParams(newParams);
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            {/* Header / Search Strip */}
            <div className="bg-white border-b border-gray-100 py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-display font-bold text-dark mb-6">Explore Our <span className="text-primary">Collection</span></h1>
                    <div className="flex flex-col md:flex-row gap-8">
                        <form onSubmit={handleSearch} className="flex-grow group relative">
                            <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search products, brands, or specific categories..."
                                className="w-full pl-20 pr-40 py-6 bg-gray-50 border border-gray-100 rounded-[32px] focus:outline-none focus:border-primary/50 focus:bg-white transition-all font-medium shadow-inner focus:shadow-2xl focus:shadow-primary/5"
                            />
                            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 px-10 py-3.5 bg-primary text-white text-sm font-bold rounded-[22px] shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                                Search Now
                            </button>
                        </form>
                        <div className="flex space-x-4">
                            <button className="px-8 py-5 bg-dark text-white rounded-[20px] font-bold flex items-center space-x-3 shadow-xl shadow-dark/10 hover:shadow-dark/20 transition-all">
                                <SlidersHorizontal className="w-5 h-5" />
                                <span>Advanced Filters</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Sidebar Filters */}
                    <aside className="hidden lg:block space-y-10">
                        <div>
                            <h3 className="text-lg font-bold mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-primary rounded-full mr-3"></span>
                                Categories
                            </h3>
                            <div className="space-y-4">
                                {categories.map(cat => (
                                    <label key={cat._id} className="flex items-center group cursor-pointer">
                                        <div className={`w-6 h-6 border-2 rounded-lg flex items-center justify-center transition-colors ${searchParams.get('category') === cat._id ? 'border-primary bg-primary' : 'border-gray-200 group-hover:border-primary'}`}>
                                            {searchParams.get('category') === cat._id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={searchParams.get('category') === cat._id}
                                            onChange={() => handleCategoryToggle(cat._id)}
                                        />
                                        <span className={`ml-4 font-bold transition-colors ${searchParams.get('category') === cat._id ? 'text-dark' : 'text-gray-500 group-hover:text-dark'}`}>{cat.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-secondary rounded-full mr-3"></span>
                                Max Price: Rs. {Number(priceRange).toLocaleString()}
                            </h3>
                            <div className="space-y-6 px-2">
                                <input
                                    type="range"
                                    min="0"
                                    max="300000"
                                    step="1000"
                                    value={priceRange}
                                    onChange={handlePriceChange}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary"
                                />
                                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <span>Rs. 0</span>
                                    <span>Rs. 300,000+</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-primary/5 rounded-[32px] p-8 border border-primary/10">
                            <h4 className="font-bold text-primary mb-2">Sustainable Picking?</h4>
                            <p className="text-xs text-primary/60 mb-4 font-medium">Filter products from eco-friendly certified vendors.</p>
                            <button className="w-full py-3 bg-primary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all outline-none">Enable Mode</button>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        <div className="flex justify-between items-center mb-10">
                            <p className="text-gray-400 font-medium">
                                {loading ? 'Loading products...' : `Showing ${products.length} products`}
                            </p>
                            <div className="flex items-center space-x-6">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By:</span>
                                <select className="bg-transparent border-none font-bold text-dark focus:ring-0 cursor-pointer">
                                    <option>Most Relevant</option>
                                    <option>Newest Arrivals</option>
                                    <option>Price: Low to High</option>
                                    <option>Customer Rating</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex justify-center py-20">
                                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                                {products.map(product => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        )}

                        {!loading && products.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-[40px] border border-gray-100 shadow-sm">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Search className="w-8 h-8 text-gray-300" />
                                </div>
                                <h3 className="text-2xl font-bold text-dark mb-2">No products found</h3>
                                <p className="text-gray-400 font-medium mb-8">Try adjusting your filters or search term</p>
                                <button
                                    onClick={() => setSearchParams({})}
                                    className="px-8 py-3 bg-primary text-white rounded-2xl font-bold"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}

                        <div className="mt-20 flex justify-center">
                            <nav className="flex items-center space-x-4">
                                <button className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"><ChevronLeft className="w-5 h-5" /></button>
                                <button className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-bold shadow-lg shadow-primary/20">1</button>
                                <button className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm font-bold">2</button>
                                <button className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm font-bold">3</button>
                                <button className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"><ChevronRight className="w-5 h-5" /></button>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductListingPage;
