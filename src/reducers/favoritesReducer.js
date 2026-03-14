export const initialState = JSON.parse(localStorage.getItem('favourites')) || [];

export const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const isFavorite = state.includes(action.payload);
      let newState;
      if (isFavorite) {
        newState = state.filter((id) => id !== action.payload);
      } else {
        newState = [...state, action.payload];
      }
      localStorage.setItem('favourites', JSON.stringify(newState));
      return newState;
    }
    default:
      return state;
  }
};
