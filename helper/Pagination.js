import { DataStore } from "../store/Data";

export const loadMoreData = (currentPage, setCurrentPage, setChanells, getPaginatedData, allData) => {
  const nextPageData = getPaginatedData(currentPage + 1, allData);
  

  const newDataWithFavorites = nextPageData.map(item => {
    const isFavorite = DataStore.favoriteChanells.some(channel => channel.radio_id === item.radio_id);
    return { ...item, isFavorite };
  });

  setChanells(prevData => [...prevData, ...newDataWithFavorites]);
  setCurrentPage(prevPage => prevPage + 1);
};

export const getPaginatedData = (page, allData, ITEMS_PER_PAGE=15) => {
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  return allData.slice(startIndex, endIndex);
};
