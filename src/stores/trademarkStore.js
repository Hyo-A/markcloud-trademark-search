import { create } from "zustand";
import { API_ENDPOINTS } from "../config/api";

const useTrademarkStore = create((set, get) => ({
  country: "KR",
  krData: [],
  usData: [],
  isLoading: false,
  error: null,

  filters: {
    keyword: "",
    applicationNumber: "",
    registerStatus: "all",
    startDate: "",
    endDate: "",
    productClasses: [],
  },

  sortBy: "date-desc",

  pagination: {
    currentPage: 1,
    itemsPerPage: 20,
  },

  favorites: [],

  setCountry: (country) => {
    set({ country });
    const { krData, usData } = get();

    if (country === "KR" && krData.length === 0) {
      get().fetchTrademarks("KR");
    } else if (country === "US" && usData.length === 0) {
      get().fetchTrademarks("US");
    }
  },

  fetchTrademarks: async (country) => {
    set({ isLoading: true, error: null });
    try {
      const fileName = API_ENDPOINTS[country];

      const response = await fetch(fileName);

      if (!response.ok) {
        throw new Error(`데이터를 불러올 수 없습니다: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("데이터가 비어있습니다");
      }

      if (country === "KR") {
        set({ krData: data, isLoading: false, error: null });
      } else {
        set({ usData: data, isLoading: false, error: null });
      }
    } catch (error) {
      console.error("데이터 로드 오류:", error);

      const userFriendlyMessage = (() => {
        if (error.message.includes("fetch")) {
          return "네트워크 연결을 확인해주세요";
        }
        if (error.message.includes("404")) {
          return "데이터 파일을 찾을 수 없습니다";
        }
        if (error.message.includes("500")) {
          return "서버에 문제가 발생했습니다";
        }
        return error.message;
      })();

      set({ error: userFriendlyMessage, isLoading: false });
    }
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
  },

  resetFilters: () => {
    set({
      filters: {
        keyword: "",
        applicationNumber: "",
        registerStatus: "all",
        startDate: "",
        endDate: "",
        productClasses: [],
      },
    });
  },

  setSortBy: (sortBy) => {
    set({ sortBy });
  },

  setCurrentPage: (page) => {
    set((state) => ({
      pagination: { ...state.pagination, currentPage: page },
    }));
  },

  toggleFavorite: (applicationNumber) => {
    const { favorites } = get();
    let newFavorites;

    if (favorites.includes(applicationNumber)) {
      newFavorites = favorites.filter((num) => num !== applicationNumber);
    } else {
      newFavorites = [...favorites, applicationNumber];
    }

    set({ favorites: newFavorites });
    localStorage.setItem("trademarkFavorites", JSON.stringify(newFavorites));
  },

  loadFavorites: () => {
    const saved = localStorage.getItem("trademarkFavorites");
    if (saved) {
      set({ favorites: JSON.parse(saved) });
    }
  },
}));

export const getFilteredTrademarks = (state) => {
  const { country, krData, usData, filters, sortBy } = state;
  const data = country === "KR" ? krData : usData;

  let filtered = data.filter((trademark) => {
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      const productName = (trademark.productName || "").toLowerCase();
      const productNameEng = (trademark.productNameEng || "").toLowerCase();

      if (!productName.includes(keyword) && !productNameEng.includes(keyword)) {
        return false;
      }
    }

    if (filters.applicationNumber) {
      if (!trademark.applicationNumber.includes(filters.applicationNumber)) {
        return false;
      }
    }

    if (filters.registerStatus && filters.registerStatus !== "all") {
      if (trademark.registerStatus !== filters.registerStatus) {
        return false;
      }
    }

    if (filters.startDate) {
      if (trademark.applicationDate < filters.startDate) {
        return false;
      }
    }

    if (filters.endDate) {
      if (trademark.applicationDate > filters.endDate) {
        return false;
      }
    }

    if (filters.productClasses && filters.productClasses.length > 0) {
      const trademarkClasses = trademark.asignProductMainCodeList || [];
      const hasMatchingClasses = filters.productClasses.some((selectedClass) =>
        trademarkClasses.includes(selectedClass)
      );

      if (!hasMatchingClasses) {
        return false;
      }
    }

    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "date-desc":
        return (b.applicationDate || "").localeCompare(a.applicationDate || "");
      case "date-asc":
        return (a.applicationDate || "").localeCompare(b.applicationDate || "");
      case "name-asc": {
        const nameA = (a.productName || a.productNameEng || "").toLowerCase();
        const nameB = (b.productName || b.productNameEng || "").toLowerCase();
        return nameA.localeCompare(nameB);
      }
      case "name-desc": {
        const nameA = (a.productName || a.productNameEng || "").toLowerCase();
        const nameB = (b.productName || b.productNameEng || "").toLowerCase();
        return nameB.localeCompare(nameA);
      }
      default:
        return 0;
    }
  });

  return filtered;
};

export default useTrademarkStore;
