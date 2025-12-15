import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import useTrademarkStore from "../stores/trademarkStore";
import { formatDateToDisplay } from "../utils/dateFormat";
import { FaHeart } from "react-icons/fa";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-top: 1px solid var(--color-border-medium);
  min-height: calc(100vh - 77px);

  @media (max-width: 768px) and (min-width: 481px) {
    min-height: calc(100vh - 66px);
  }

  @media (max-width: 480px) {
    min-height: calc(100vh - 62px);
  }
`;

const ResultSection = styled.div`
  background-color: var(--color-bg-secondary);
  padding: 32px;
  box-shadow: 0 1px 3px var(--shadow-light);
  flex: 1;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Header = styled.div`
  margin: 32px 26px;

  @media (max-width: 768px) {
    margin: 24px 20px;
  }
`;

const Title = styled.h1`
  font-size: 30px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 12px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const Description = styled.p`
  font-size: 16px;
  color: var(--color-text-secondary);

  @media (max-width: 768px) {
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

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 20px;
  opacity: 0.3;

  @media (max-width: 768px) {
    font-size: 48px;
  }
`;

const EmptyTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text-secondary);
  margin-bottom: 12px;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const EmptyDescription = styled.p`
  font-size: 16px;
  color: var(--color-text-tertiary);
  margin-bottom: 32px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const GoBackButton = styled.button`
  padding: 12px 32px;
  background-color: var(--color-primary-light);
  color: var(--color-bg-primary);
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--color-primary-hover);
    box-shadow: 0 4px 12px var(--shadow-button);
  }

  @media (max-width: 768px) {
    padding: 10px 24px;
    font-size: 14px;
  }
`;

export default function FavoritePage() {
  const navigate = useNavigate();

  const { krData, usData, favorites, toggleFavorite } = useTrademarkStore();

  const allData = [...krData, ...usData];

  const favoriteTrademarks = allData.filter((trademark) =>
    favorites.includes(trademark.applicationNumber)
  );

  const handleHeartClick = (e, applicationNumber) => {
    e.stopPropagation();
    toggleFavorite(applicationNumber);
  };

  const handleCardClick = (applicationNumber) => {
    navigate(`/detail/${applicationNumber}`);
  };

  if (favoriteTrademarks.length === 0) {
    return (
      <Container>
        <Header>
          <Title>즐겨찾기</Title>
          <Description>즐겨찾기한 상표를 확인할 수 있습니다.</Description>
        </Header>

        <ResultSection>
          <EmptyState>
            <EmptyIcon>
              <FaHeart />
            </EmptyIcon>
            <EmptyTitle>아직 즐겨찾기한 상표가 없습니다.</EmptyTitle>
            <EmptyDescription>
              즐겨찾기한 상표를 추가하려면 상표 상세 페이지에서 하트 버튼을
              클릭하세요.
            </EmptyDescription>

            <GoBackButton onClick={() => navigate("/")}>
              메인 페이지로 돌아가기
            </GoBackButton>
          </EmptyState>
        </ResultSection>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>즐겨찾기</Title>
        <Description>
          총 {favoriteTrademarks.length}개의 상표를 저장했습니다.
        </Description>
      </Header>

      <ResultSection>
        <TrademarkGrid>
          {favoriteTrademarks.map((trademark) => (
            <TrademarkCardWrapper key={trademark.applicationNumber}>
              <HeartButton
                onClick={(e) =>
                  handleHeartClick(e, trademark.applicationNumber)
                }
              >
                <FaHeart color="var(--color-heart-red)" size={22} />
              </HeartButton>

              <TrademarkCard
                onClick={() => handleCardClick(trademark.applicationNumber)}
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
      </ResultSection>
    </Container>
  );
}
