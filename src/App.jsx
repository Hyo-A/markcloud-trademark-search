import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage";
import DetailPage from "./pages/DetailPage";
import FavoritePage from "./pages/FavoritePage";
import Header from "./components/common/Header";
import ErrorBoundary from "./components/common/ErrorBoundary";
import useTrademarkStore from "./stores/trademarkStore";

function App() {
  const { krData, usData, fetchTrademarks, loadFavorites } =
    useTrademarkStore();

  useEffect(() => {
    /* 앱 초기화 시 모든 데이터 로드

     * 설계 결정 근거:
     * 1. 데이터 소스: 로컬 JSON 파일 (public 폴더)
     * 2. 로딩 시간: 두 파일 합쳐도 100ms 이내로 매우 빠름
     * 3. 즐겨찾기 기능: 한국/미국 상표가 섞여있어 두 데이터 모두 필요
     * 4. 사용자 경험: 페이지 전환 시 로딩 없이 즉각 반응

     * 만약 실제 API 서버였다면:
     * - 지연 로딩(Lazy Loading) 방식 사용
     * - 필요한 데이터만 요청하여 초기 로딩 시간 단축
     * - 서버 부하 감소
     */

    loadFavorites();
    if (krData.length === 0) {
      fetchTrademarks("KR");
    }
    if (usData.length === 0) {
      fetchTrademarks("US");
    }
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/favorites" element={<FavoritePage />} />
          <Route path="/detail/:applicationNumber" element={<DetailPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
