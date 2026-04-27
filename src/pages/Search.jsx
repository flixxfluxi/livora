import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, MapPin, Grid, List as ListIcon } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import AutoText from '../components/AutoText';
import { mockProperties } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import './Search.css';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || '',
    priceRange: searchParams.get('price') || '50000000'
  });

  useEffect(() => {
    setLoading(true);
    // Simulate API call with filtering
    setTimeout(() => {
      let filtered = mockProperties;
      
      if (filters.location) {
        filtered = filtered.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()));
      }
      
      if (filters.type) {
        filtered = filtered.filter(p => p.type.toLowerCase() === filters.type.toLowerCase());
      }
      
      filtered = filtered.filter(p => p.price <= parseInt(filters.priceRange));
      
      setProperties(filtered);
      setLoading(false);
    }, 600);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
    const params = {};
    if (newFilters.location) params.location = newFilters.location;
    if (newFilters.type) params.type = newFilters.type;
    if (newFilters.priceRange) params.price = newFilters.priceRange;
    setSearchParams(params);
  };

  return (
    <div className="search-page">
      {/* FILTER BAR */}
      <div className="filter-bar glass">
        <div className="container filter-container">
          <div className="filter-group">
            <div className="filter-item">
              <label><AutoText>Location</AutoText></label>
              <select 
                value={filters.location} 
                onChange={(e) => handleFilterChange('location', e.target.value)}
              >
                <option value=""><AutoText>All Regions</AutoText></option>
                <option value="Sahel"><AutoText>Sahel</AutoText></option>
                <option value="Gouna"><AutoText>Gouna</AutoText></option>
                <option value="Cairo"><AutoText>Cairo</AutoText></option>
                <option value="Sokhna"><AutoText>Sokhna</AutoText></option>
              </select>
            </div>
            
            <div className="filter-divider"></div>
            
            <div className="filter-item">
              <label><AutoText>Property Type</AutoText></label>
              <select 
                value={filters.type} 
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value=""><AutoText>Any Type</AutoText></option>
                <option value="villa"><AutoText>Villa</AutoText></option>
                <option value="chalet"><AutoText>Chalet</AutoText></option>
                <option value="penthouse"><AutoText>Penthouse</AutoText></option>
              </select>
            </div>
            
            <div className="filter-divider"></div>
            
            <div className="filter-item price-slider">
              <div className="flex-between">
                <label><AutoText>Budget (Up to)</AutoText></label>
                <span className="price-val">{(parseInt(filters.priceRange) / 1000000).toFixed(0)}M EGP</span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="100000000" 
                step="1000000"
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              />
            </div>
          </div>
          
          <div className="view-controls">
            <button className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}><Grid size={18} /></button>
            <button className={`view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}><ListIcon size={18} /></button>
          </div>
        </div>
      </div>

      <div className="container search-results-container">
        <div className="results-header">
          <h2>{loading ? <AutoText>Searching...</AutoText> : <span><AutoText>{properties.length}</AutoText> <AutoText>Exclusive Properties Found</AutoText></span>}</h2>
          <p><AutoText>Showing premium results in</AutoText> <AutoText>{filters.location || 'all of Egypt'}</AutoText></p>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4].map(i => <div key={i} className="skeleton-card luxury-shadow"></div>)}
          </div>
        ) : properties.length > 0 ? (
          <div className={`results-${viewMode}`}>
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} viewMode={viewMode} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3><AutoText>No properties found matching your filters</AutoText></h3>
            <button className="btn btn-primary" onClick={() => setFilters({location: '', type: '', priceRange: '50000000'})}><AutoText>Reset All Filters</AutoText></button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
