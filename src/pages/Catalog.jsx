import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiHeart, FiSliders } from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/300x300?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const initialCategoryId = searchParams.get('categoryId') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState(initialSearch);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortType, setSortType] = useState('newest');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    const nextParams = {};

    if (search.trim()) nextParams.search = search.trim();
    if (categoryId) nextParams.categoryId = categoryId;

    setSearchParams(nextParams);
  }, [search, categoryId, setSearchParams]);

  const fetchInitialData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get('/product/all'),
        api.get('/category/all'),
      ]);

      setProducts(productsRes.data.products || []);
      setCategories(categoriesRes.data.categories || []);
    } catch (error) {
      console.error('Catalog data olishda xato:', error);
      alert("Mahsulotlarni olishda xato bo'ldi");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const text = search.trim().toLowerCase();

      result = result.filter((product) => {
        const name = product.name?.toLowerCase() || '';
        const brand = product.brand?.toLowerCase() || '';
        const description = product.description?.toLowerCase() || '';

        return (
          name.includes(text) ||
          brand.includes(text) ||
          description.includes(text)
        );
      });
    }

    if (categoryId) {
      result = result.filter((product) => product.categoryId === categoryId);
    }

    if (minPrice) {
      result = result.filter((product) => Number(product.price) >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((product) => Number(product.price) <= Number(maxPrice));
    }

    if (sortType === 'priceAsc') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortType === 'priceDesc') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sortType === 'ratingDesc') {
      result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    if (sortType === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [products, search, categoryId, minPrice, maxPrice, sortType]);

  const clearFilters = () => {
    setSearch('');
    setCategoryId('');
    setMinPrice('');
    setMaxPrice('');
    setSortType('newest');
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '100px', textAlign: 'center', fontSize: '24px' }}>
          Yuklanmoqda...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', fontFamily: 'sans-serif' }}>
      <Navbar />

      <main style={{ padding: '40px 60px' }}>
        <div style={{ marginBottom: '30px' }}>
          <p style={{ color: '#999', marginBottom: '8px' }}>
            Home / Products
          </p>

          <h1 style={{ fontSize: '32px', margin: 0 }}>
            Products
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px' }}>
          <aside
            style={{
              border: '1px solid #EBEBEB',
              borderRadius: '12px',
              padding: '20px',
              height: 'fit-content',
              backgroundColor: '#FAFAFA',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <FiSliders />
              <h3 style={{ margin: 0 }}>Filters</h3>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>
                Search
              </label>

              <input
                type="text"
                placeholder="iPhone, Samsung..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '8px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>
                Category
              </label>

              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '8px',
                  boxSizing: 'border-box',
                }}
              >
                <option value="">All categories</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>
                Price
              </label>

              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  style={{
                    width: '50%',
                    padding: '12px',
                    border: '1px solid #DDD',
                    borderRadius: '8px',
                    boxSizing: 'border-box',
                  }}
                />

                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  style={{
                    width: '50%',
                    padding: '12px',
                    border: '1px solid #DDD',
                    borderRadius: '8px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <button
              onClick={clearFilters}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#000',
                color: '#FFF',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Clear filters
            </button>
          </aside>

          <section>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '25px',
              }}
            >
              <p style={{ color: '#777', margin: 0 }}>
                Products found: <b style={{ color: '#000' }}>{filteredProducts.length}</b>
              </p>

              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                style={{
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '8px',
                  width: '220px',
                }}
              >
                <option value="newest">Newest</option>
                <option value="priceAsc">Price: low to high</option>
                <option value="priceDesc">Price: high to low</option>
                <option value="ratingDesc">Rating</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div
                style={{
                  padding: '80px',
                  textAlign: 'center',
                  backgroundColor: '#FAFAFA',
                  borderRadius: '12px',
                  color: '#777',
                }}
              >
                Mahsulot topilmadi.
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '20px',
                }}
              >
                {filteredProducts.map((product) => (
                  <Link
                    to={`/product/${product.id}`}
                    key={product.id}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div
                      style={{
                        backgroundColor: '#F6F6F6',
                        borderRadius: '12px',
                        padding: '20px',
                        minHeight: '360px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        position: 'relative',
                      }}
                    >
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          alert("Sevimlilarga qo'shildi!");
                        }}
                        style={{
                          position: 'absolute',
                          top: '18px',
                          right: '18px',
                          color: '#999',
                          cursor: 'pointer',
                          fontSize: '22px',
                        }}
                      >
                        <FiHeart />
                      </div>

                      <img
                        src={getImageUrl(product.image)}
                        alt={product.name}
                        style={{
                          width: '180px',
                          height: '180px',
                          objectFit: 'contain',
                          margin: '25px 0 20px',
                        }}
                      />

                      <h4
                        style={{
                          fontSize: '15px',
                          fontWeight: '500',
                          textAlign: 'center',
                          margin: '0 0 12px',
                          minHeight: '40px',
                        }}
                      >
                        {product.name}
                      </h4>

                      <p
                        style={{
                          fontSize: '20px',
                          fontWeight: '700',
                          margin: '0 0 20px',
                        }}
                      >
                        {Number(product.price).toLocaleString()} so'm
                      </p>

                      <button
                        style={{
                          marginTop: 'auto',
                          width: '100%',
                          padding: '14px',
                          backgroundColor: '#000',
                          color: '#FFF',
                          border: 'none',
                          borderRadius: '8px',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}