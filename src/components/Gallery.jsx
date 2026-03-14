import React, { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import { favouritesReducer } from '../reducers/favouritesReducer'; 

const Gallery = () => {

  const {photos, loading, error} = useFetchPhotos();

  const [searchItem, setSearchItem] = useState('');
  const handleSearch = useCallback( (e) => {
    setSearchItem(e.target.value);
  }, []); 

  const initialState = {
    favourites: JSON.parse(localStorage.getItem('favourites') || '[]') 
  };

  const [state, dispatch] = useReducer(favouritesReducer, initialState);  

  useEffect( () => {
    localStorage.setItem('favourites', JSON.stringify(state.favourites));
  }, [state.favourites]); 

  const filteredPhotos = useMemo( () => {
    if (!searchItem) return photos;

    return photos.filter( photo => 
      photo.author.toLowerCase().includes(searchItem.toLowerCase()) 
    );
  }, [photos, searchItem]);

  const isFavourite = (photoId) => {
    return state.favourites.some(fav => fav.id === photoId);
  };

  const toggleFavourite = (photo) => {
    if (isFavourite(photo.id)) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: photo.id}); 
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: photo}); 
    }
  };

  if (loading) {
    return(
      <div className='flex justify-center items-center h-screen'>
        <div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500'></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <div className='text-red-700 bg-red-100 border border-red-400 px-4 py-3 rounded'>
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by author name..."
          value={searchItem}
          onChange={handleSearch}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {filteredPhotos.map((photo) => (
          <div className='bg-white rounded-lg shadow-lg overflow-hidden' key={photo.id}>
            <img 
              src={`https://picsum.photos/id/${photo.id}/300/200`} 
              alt={photo.author} 
              className='w-full h-48 object-cover' 
            />
            <div className="p-4 flex justify-between items-center">
              <p className="text-gray-800 font-medium truncate">{photo.author}</p>
              <button 
                onClick={() => toggleFavourite(photo)}
                className="focus:outline-none"
              >
                <svg 
                  className={`w-6 h-6 ${
                    isFavourite(photo.id) 
                      ? 'text-red-500 fill-current' 
                      : 'text-gray-400 hover:text-red-500'
                  }`}
                  fill={isFavourite(photo.id) ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                  />
                </svg>
              </button>
            </div>
            
          </div>
        ))}
      </div>
      {filteredPhotos.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-500">No photos found matching "{searchItem}"</p>
        </div>
      )}
    </div>
  );
};

export default Gallery;