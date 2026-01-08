import React, { useState } from 'react';
import { ShoppingBag, Star, AlertTriangle, DollarSign, Search, Plus, Edit2, Trash2, Package } from 'lucide-react';
import StatCard from '../components/StatCard';
import CRUDModal from '../components/CRUDModal';

export default function Products({ products, setProducts }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({ id: '', name: '', category: '', price: '', stock: '', sales: '' });

  // Handle stats dynamically based on current products state
  const totalProducts = products.length;
  const topSellingCount = products.filter(p => parseInt(p.sales) > 700).length;
  const lowStockCount = products.filter(p => parseInt(p.stock) < 80).length;
  
  const totalRevenueVal = products.reduce((sum, p) => {
    const price = parseFloat(p.price.toString().replace('$', ''));
    const sales = parseInt(p.sales.toString());
    return sum + (price * sales);
  }, 0);

  const totalRevenueText = `$${totalRevenueVal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  // Filter products based on search
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Trigger Add modal
  const handleAddClick = () => {
    setEditMode(false);
    setCurrentProduct({ id: '', name: '', category: '', price: '', stock: '', sales: '' });
    setModalOpen(true);
  };

  // Trigger Edit modal
  const handleEditClick = (product) => {
    setEditMode(true);
    setCurrentProduct({ ...product });
    setModalOpen(true);
  };

  // Delete product
  const handleDeleteClick = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Handle Form Change
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct(prev => ({ ...prev, [name]: value }));
  };

  // Handle Submit (Create or Update)
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!currentProduct.name || !currentProduct.category || !currentProduct.price || currentProduct.stock === '') return;

    // Formatting price and sales
    const formattedPrice = currentProduct.price.toString().startsWith('$') 
      ? currentProduct.price 
      : `$${parseFloat(currentProduct.price).toFixed(2)}`;

    if (editMode) {
      // Update
      setProducts(products.map(p => p.id === currentProduct.id ? { 
        ...currentProduct, 
        price: formattedPrice,
        stock: parseInt(currentProduct.stock),
        sales: parseInt(currentProduct.sales || 0)
      } : p));
    } else {
      // Create
      const newProduct = {
        id: Date.now().toString(),
        name: currentProduct.name,
        category: currentProduct.category,
        price: formattedPrice,
        stock: parseInt(currentProduct.stock),
        sales: parseInt(currentProduct.sales || 0)
      };
      setProducts([newProduct, ...products]);
    }
    setModalOpen(false);
  };

  return (
    <div className="page-container">
      {/* Metrics Cards */}
      <div className="kpi-grid">
        <StatCard title="Total Products" value={totalProducts} change={2.3} isPositive={true} icon={ShoppingBag} changeText="active items" />
        <StatCard title="Top Selling" value={topSellingCount} change={4.5} isPositive={true} icon={Star} changeText="above 700 sales" />
        <StatCard title="Low Stock" value={lowStockCount} change={-12.2} isPositive={false} icon={AlertTriangle} changeText="less than 80 stock" />
        <StatCard title="Total Revenue" value={totalRevenueText} change={15.4} isPositive={true} icon={DollarSign} changeText="from listing sales" />
      </div>

      {/* Product List Table Card */}
      <div className="table-card">
        <div className="table-header-bar">
          <h3 className="table-title">Product List</h3>
          <div className="table-actions">
            <div className="search-input-wrapper">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={handleAddClick}>
              <Plus size={16} />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Sales</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '30px' }}>
                    No products found. Add one to get started!
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const isLowStock = parseInt(product.stock) < 80;
                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="product-cell">
                          <div 
                            className="product-avatar" 
                            style={{ 
                              background: 'var(--bg-input)', 
                              border: '1px solid var(--border-subtle)', 
                              color: 'var(--color-indigo)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: 'var(--glow-indigo)'
                            }}
                          >
                            <Package size={16} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 600 }}>{product.name}</div>
                          </div>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>{product.price}</td>
                      <td>
                        <span className={`badge ${isLowStock ? 'inactive' : 'active'}`} style={{ minWidth: '55px', textAlign: 'center' }}>
                          {product.stock}
                        </span>
                      </td>
                      <td style={{ fontFamily: 'var(--font-display)' }}>{product.sales.toLocaleString()}</td>
                      <td>
                        <div className="action-btn-group">
                          <button 
                            className="action-btn edit" 
                            onClick={() => handleEditClick(product)}
                            aria-label={`Edit ${product.name}`}
                          >
                            <Edit2 size={15} />
                          </button>
                          <button 
                            className="action-btn delete" 
                            onClick={() => handleDeleteClick(product.id)}
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRUD Add/Edit Overlay Modal */}
      <CRUDModal 
        isOpen={modalOpen} 
        title={editMode ? 'Edit Product' : 'Add New Product'} 
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-input" 
              required
              placeholder="e.g. Wireless Noise Canceling Headphones"
              value={currentProduct.name}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <input 
              type="text" 
              name="category" 
              className="form-input" 
              required
              placeholder="e.g. Electronics, Home, Fitness"
              value={currentProduct.category}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="form-label">Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                name="price" 
                className="form-input" 
                required
                placeholder="29.99"
                value={currentProduct.price.toString().replace('$', '')}
                onChange={handleFormChange}
              />
            </div>
            <div>
              <label className="form-label">Stock Qty</label>
              <input 
                type="number" 
                name="stock" 
                className="form-input" 
                required
                placeholder="100"
                value={currentProduct.stock}
                onChange={handleFormChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Sales Count</label>
            <input 
              type="number" 
              name="sales" 
              className="form-input" 
              placeholder="0"
              value={currentProduct.sales}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">{editMode ? 'Save Changes' : 'Create Product'}</button>
          </div>
        </form>
      </CRUDModal>
    </div>
  );
}
