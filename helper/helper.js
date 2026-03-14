import { DataStore } from "../store/Data";

export const convertFirstLetterToUpperCase = text => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const getremainingTime = time => {
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  // Saat, dakika ve saniye değerlerini formatlı bir şekilde döndür
  const formattedTime = `${String(hours).padStart(2, '0')}:${String(
    minutes,
  ).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return formattedTime;
};

// fovorilere ekle/kaldır işlemi
export const updateFavoriteItem = (item, stations, setStations) => {
  const updatedStations = stations.map(station =>
    station.radio_id === item.radio_id ? { ...station, isFavorite: !station.isFavorite } : station
  );

  setStations(updatedStations);

  DataStore.updateFavorites(item)
};

//şuan çalan radyoya aktif özelliği ekler
export const selectedChanellItem = (id, stations, setStations) => {
  const updatedStations = [...stations];
  const selectedIndex = updatedStations.findIndex(station => station.radio_id === id);

  if (selectedIndex !== -1) {
    updatedStations.forEach((station, index) => {
      updatedStations[index] = {
        ...station,
        isSelected: index === selectedIndex
      };
    });
  }

  setStations(updatedStations);
};

// data çekme işlemi
export const fetchInitialData = async (
  Data, 
  currentPage, 
  setChanells, 
  setLoading, 
  getPaginatedData, 
  ITEMS_PER_PAGE, 
  paginate = true
) => {
  try {
    // Veriyi alfabetik olarak sıralıyoruz
    const allData = [...Data]
      .filter(item => item?.radio_name) // `radio_name` olmayanları çıkar
      .sort((a, b) => a.radio_name.localeCompare(b.radio_name));

    let firstPageData;
    if (paginate) {
      firstPageData = getPaginatedData(currentPage, allData, ITEMS_PER_PAGE);
    } else {
      firstPageData = allData;
    }

    setChanells(firstPageData);
    setLoading(false);
  } catch (error) {
    console.error("Veri alınırken bir hata oluştu:", error);
    setLoading(false);
  }
};