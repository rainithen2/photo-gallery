export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FAVOURITE':  
      return {
        ...state,
        favourites: [...state.favourites, action.payload]  
      };
    
    case 'REMOVE_FAVOURITE':  
      return {
        ...state,
        favourites: state.favourites.filter(fav => fav.id !== action.payload)
      };
    
    default:
      return state;
  }
};