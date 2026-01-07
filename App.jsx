import React, { useReducer, useEffect, useState } from 'react';
// Oluşturduğumuz parçaları içeri aktarıyoruz
import { fetchPosts } from './api/postsApi';
import { postsReducer, initialState } from './reducer/postsReducer';
import FilterForm from './components/FilterForm';
import PostList from './components/PostList';

function App() {
  // 1. useReducer ile ana state yönetimi (loading, data, error)
  const [state, dispatch] = useReducer(postsReducer, initialState);
  
  // 2. useState ile arama metnini tutuyoruz (Controlled Input)
  const [filterText, setFilterText] = useState('');

  // 3. useEffect ile sayfa açıldığında verileri çekiyoruz
  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await fetchPosts();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (error) {
        dispatch({ type: 'FETCH_ERROR', payload: error.message });
      }
    };

    loadData();
  }, []);

  // 4. Derived State: Filtreleme işlemini render sırasında yapıyoruz
  // Gereksinim: Filtrelenmiş postlar için ayrı bir state tutulmadı!
  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Post Dashboard</h1>
      
      {/* Filtreleme Formu */}
      <FilterForm filterText={filterText} onFilterChange={setFilterText} />

      {/* Duruma Göre Ekranda Ne Görüneceği (Conditional Rendering) */}
      {state.loading && <p style={{ textAlign: 'center' }}>Veriler yükleniyor, lütfen bekleyin...</p>}
      
      {state.error && (
        <div style={{ padding: '20px', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '8px' }}>
          Hata: {state.error}
        </div>
      )}
      
      {!state.loading && !state.error && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}

export default App;