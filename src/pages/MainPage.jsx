import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import useTrademarkStore, {
  getFilteredTrademarks,
} from "../stores/trademarkStore";
import { formatDateToDisplay } from "../utils/dateFormat";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import FilterPanel from "../components/search/FilterPanel";
import Pagination from "../components/common/Pagination";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  min-height: calc(100vh - 77px);

  @media (max-width: 768px) and (min-width: 481px) {
    min-height: calc(100vh - 66px);
  }

  @media (max-width: 480px) {
    min-height: calc(100vh - 62px);
  }
`;

const ResultSection = styled.div`
  flex: 1;
  background-color: var(--color-bg-secondary);
  padding: 32px;
  box-shadow: 0 1px 3px var(--shadow-light);
  min-height: 400px;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const ResultHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const ResultCount = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-secondary);

  strong {
    color: var(--color-primary);
    font-weight: 700;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const SortSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid var(--color-border-medium);
  border-radius: 6px;
  font-size: 14px;
  color: var(--color-text-secondary);
  background-color: var(--color-bg-primary);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: var(--color-primary);
  }

  &:focus {
    border-color: var(--color-primary);
    outline: none;
    box-shadow: 0 0 0 3px var(--shadow-primary);
  }

  @media (max-width: 768px) {
    padding: 6px 10px;
    font-size: 13px;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: var(--color-text-tertiary);
  font-size: 16px;

  @media (max-width: 768px) {
    padding: 60px 20px;
    font-size: 14px;
  }
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: var(--color-danger);
  font-size: 16px;

  @media (max-width: 768px) {
    padding: 60px 20px;
    font-size: 14px;
  }
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: var(--color-text-tertiary);
  font-size: 16px;

  @media (max-width: 768px) {
    padding: 60px 20px;
    font-size: 14px;
  }
`;

const TrademarkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }

  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(300px, 1fr));
  }
`;

const TrademarkCard = styled.div`
  border: 1px solid var(--color-border-light);
  border-radius: 8px;
  padding: 20px;
  transition: all 0.2s;
  cursor: pointer;
  min-height: 192px;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-transparent);

  @media (max-width: 768px) {
    padding: 16px;
    min-height: 170px;
  }
`;

const TradeName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--color-text-primary);
  padding-right: 50px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 16px;
    padding-right: 45px;
  }
`;

const TradeInfo = styled.p`
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 4px;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const TradeInfoEng = styled(TradeInfo)`
  font-style: italic;
  font-size: 13px;
`;

const StatusBadge = styled.span`
  width: fit-content;
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-top: 8px;
  background-color: ${(props) => {
    if (props.$status === "등록" || props.$status === "LIVE")
      return "var(--color-success-bg)";
    if (props.$status === "실효" || props.$status === "DEAD")
      return "var(--color-danger-bg)";
    return "var(--color-button-secondary)";
  }};
  color: ${(props) => {
    if (props.$status === "등록" || props.$status === "LIVE")
      return "var(--color-success)";
    if (props.$status === "실효" || props.$status === "DEAD")
      return "var(--color-danger-light)";
    return "var(--color-text-secondary)";
  }};

  @media (max-width: 768px) {
    font-size: 11px;
    padding: 3px 10px;
  }
`;

const TrademarkCardWrapper = styled.div`
  position: relative;

  &:hover ${TrademarkCard} {
    border-color: var(--color-primary);
    box-shadow: 0 4px 12px var(--shadow-primary);
    background-color: var(--color-bg-primary);
  }
`;

const HeartButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;

  @media (max-width: 768px) {
    top: 12px;
    right: 12px;
    font-size: 20px;
  }
`;

export default function MainPage() {
  const {
    country,
    krData,
    usData,
    filters,
    sortBy,
    setSortBy,
    pagination,
    setCurrentPage,
    favorites,
    toggleFavorite,
    isLoading,
    error,
  } = useTrademarkStore();

  const filteredTrademarks = getFilteredTrademarks({
    country,
    krData,
    usData,
    filters,
    sortBy,
  });

  const navigate = useNavigate();

  const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
  const end = start + pagination.itemsPerPage;
  const paginatedTrademarks = filteredTrademarks.slice(start, end);

  const totalPages = Math.ceil(
    filteredTrademarks.length / pagination.itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [country, setCurrentPage]);

  return (
    <Container>
      <FilterPanel />
      <ResultSection>
        <ResultHeader>
          <ResultCount>
            검색 결과: <strong>{filteredTrademarks.length}</strong>건
          </ResultCount>

          <SortSelect
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">최신순</option>
            <option value="date-asc">오래된순</option>
            <option value="name-asc">이름순 (가나다)</option>
            <option value="name-desc">이름순 (다나가)</option>
          </SortSelect>
        </ResultHeader>

        {isLoading && <LoadingMessage>검색 중...</LoadingMessage>}

        {error && <ErrorMessage>⚠{error}</ErrorMessage>}

        {!isLoading && !error && filteredTrademarks.length === 0 && (
          <EmptyMessage>검색 결과가 없습니다.</EmptyMessage>
        )}

        {!isLoading && !error && filteredTrademarks.length > 0 && (
          <TrademarkGrid>
            {paginatedTrademarks.map((trademark) => (
              <TrademarkCardWrapper key={trademark.applicationNumber}>
                <HeartButton
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(trademark.applicationNumber);
                  }}
                >
                  {favorites.includes(trademark.applicationNumber) ? (
                    <FaHeart color="var(--color-heart-red)" size={22} />
                  ) : (
                    <FaRegHeart color="var(--color-heart-gray)" size={22} />
                  )}
                </HeartButton>

                <TrademarkCard
                  key={trademark.applicationNumber}
                  onClick={() =>
                    navigate(`/detail/${trademark.applicationNumber}`)
                  }
                >
                  <TradeName
                    title={
                      trademark.productName ||
                      trademark.productNameEng ||
                      "상표명 없음"
                    }
                  >
                    {trademark.productName ||
                      trademark.productNameEng ||
                      "상표명 없음"}
                  </TradeName>
                  {trademark.productNameEng && trademark.productName && (
                    <TradeInfoEng>{trademark.productNameEng}</TradeInfoEng>
                  )}
                  <TradeInfo>출원번호: {trademark.applicationNumber}</TradeInfo>
                  <TradeInfo>
                    출원일: {formatDateToDisplay(trademark.applicationDate)}
                  </TradeInfo>
                  <StatusBadge $status={trademark.registerStatus}>
                    {trademark.registerStatus}
                  </StatusBadge>
                </TrademarkCard>
              </TrademarkCardWrapper>
            ))}
          </TrademarkGrid>
        )}

        {!isLoading && !error && filteredTrademarks.length > 0 && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </ResultSection>
    </Container>
  );
}
