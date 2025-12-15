import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import useTrademarkStore from "../stores/trademarkStore";
import { formatDateToDisplay } from "../utils/dateFormat";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import Button from "../components/common/Button";

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border-light);
  min-height: calc(100vh - 77px);

  @media (max-width: 768px) and (min-width: 481px) {
    min-height: calc(100vh - 66px);
  }

  @media (max-width: 480px) {
    min-height: calc(100vh - 62px);
  }
`;

const TopSection = styled.div`
  background-color: var(--color-bg-primary);
`;

const TopContent = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 48px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 768px) {
    padding: 24px;
    gap: 20px;
  }
`;

const LeftContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MainTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const SubTitle = styled.p`
  font-size: 18px;
  font-style: italic;
  font-weight: 300;
  color: var(--color-text-tertiary);
  margin: 0;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 6px 16px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 20px;
  background-color: ${(props) => {
    if (props.$status === "등록" || props.$status === "LIVE") {
      return "var(--color-success-bg)";
    }
    if (props.$status === "실효" || props.$status === "DEAD") {
      return "var(--color-danger-bg)";
    }
    return "var(--color-border-light)";
  }};
  color: ${(props) => {
    if (props.$status === "등록" || props.$status === "LIVE") {
      return "var(--color-success)";
    }
    if (props.$status === "실효" || props.$status === "DEAD") {
      return "var(--color-danger)";
    }
    return "var(--color-text-secondary)";
  }};

  @media (max-width: 768px) {
    font-size: 12px;
    padding: 5px 14px;
  }
`;

const RightContent = styled.div`
  display: flex;
  align-items: flex-start;
`;

const BackButton = styled(Button)`
  border: 1px solid var(--color-border-medium);
  background-color: transparent !important;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background-color: transparent;
  }
`;

const BottomSection = styled.div`
  flex: 1;
  background-color: var(--color-bg-secondary);
  width: 100%;
  padding-top: 30px;
`;

const BottomContent = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px 48px;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    padding: 0 24px 24px;
  }
`;

const TabNavigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid var(--color-border-light);
  margin-bottom: 32px;

  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
`;

const TabList = styled.div`
  display: flex;
  gap: 8px;
`;

const TabButton = styled.button`
  padding: 20px 32px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  background: none;
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
  word-break: keep-all;
  color: ${(props) =>
    props.$active ? "var(--color-primary)" : "var(--color-text-secondary)"};

  &:hover {
    color: var(--color-primary);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 3px;
    background-color: var(--color-primary);
    transform: scaleX(${(props) => (props.$active ? 1 : 0)});
    transition: transform 0.3s ease;
  }

  @media (max-width: 768px) {
    padding: 16px 20px;
    font-size: 14px;
  }
`;

const HeartButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const TabContent = styled.div`
  flex: 1;
  overflow-y: auto;
`;

// ===== 탭 내용 스타일 =====

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const InfoRow = styled.div`
  display: flex;
  padding: 20px 24px;
  background-color: var(--color-bg-primary);
  border-top: 1px solid var(--color-border-light);

  &:nth-child(1),
  &:nth-child(2) {
    border-top: none;
  }

  @media (max-width: 1024px) {
    padding: 16px 20px;
    &:nth-child(2) {
      border-top: 1px solid var(--color-border-light);
    }
  }

  @media (max-width: 768px) {
    padding: 16px 20px;
  }
`;

const InfoLabel = styled.div`
  min-width: 140px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-tertiary);
  flex-shrink: 0;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const InfoValue = styled.div`
  flex: 1;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
  word-break: break-word;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

// ===== 에러 메시지 =====

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 200px);
  padding: 40px;
  text-align: center;

  h2 {
    color: var(--color-heart-red);
    font-size: 24px;
    margin-bottom: 16px;

    @media (max-width: 768px) {
      font-size: 20px;
    }
  }

  p {
    color: var(--color-text-secondary);
    font-size: 16px;
    margin-bottom: 32px;

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }
`;

function DetailPage() {
  const { applicationNumber } = useParams();

  const navigate = useNavigate();

  const { krData, usData, favorites, toggleFavorite } = useTrademarkStore();

  const allData = [...krData, ...usData];

  const trademark = allData.find(
    (tm) => tm.applicationNumber === applicationNumber
  );

  const isFavorite = favorites.includes(trademark?.applicationNumber);

  const [activeTab, setActiveTab] = useState("basic");

  const tabs = [
    { id: "basic", label: "기본 정보" },
    { id: "publication", label: "공고 정보" },
    { id: "classification", label: "상품 분류" },
    { id: "other", label: "기타 정보" },
  ];

  if (!trademark) {
    return (
      <PageWrapper>
        <ErrorContainer>
          <h2>상표 정보를 찾을 수 없습니다.</h2>
          <p>출원번호: {applicationNumber}</p>
          <BackButton onClick={() => navigate(-1)}>← 뒤로가기</BackButton>
        </ErrorContainer>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <TopSection>
        <TopContent>
          <LeftContent>
            <TitleRow>
              <TitleGroup>
                <MainTitle>
                  {trademark.productName ||
                    trademark.productNameEng ||
                    "상표명 없음"}
                </MainTitle>
                {trademark.productNameEng && trademark.productName && (
                  <SubTitle>{trademark.productNameEng}</SubTitle>
                )}
              </TitleGroup>
            </TitleRow>
            <div>
              <StatusBadge $status={trademark.registerStatus}>
                {trademark.registerStatus}
              </StatusBadge>
            </div>
          </LeftContent>

          <RightContent>
            <BackButton onClick={() => navigate(-1)}>← 뒤로가기</BackButton>
          </RightContent>
        </TopContent>
      </TopSection>

      <BottomSection>
        <BottomContent>
          <TabNavigation>
            <TabList>
              {tabs.map((tab) => (
                <TabButton
                  key={tab.id}
                  $active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </TabButton>
              ))}
            </TabList>
            <HeartButton
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(trademark.applicationNumber);
              }}
            >
              {isFavorite ? (
                <FaHeart color="var(--color-heart-red)" size={24} />
              ) : (
                <FaRegHeart color="var(--color-heart-gray)" size={24} />
              )}
            </HeartButton>
          </TabNavigation>

          <TabContent>
            {activeTab === "basic" && (
              <InfoGrid>
                <InfoRow>
                  <InfoLabel>국가</InfoLabel>
                  <InfoValue>
                    {trademark.applicationNumber.startsWith("40")
                      ? "🇰🇷 한국"
                      : "🇺🇸 미국"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>출원번호</InfoLabel>
                  <InfoValue>{trademark.applicationNumber}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>출원일</InfoLabel>
                  <InfoValue>
                    {formatDateToDisplay(trademark.applicationDate)}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>등록상태</InfoLabel>
                  <InfoValue>{trademark.registerStatus}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>등록번호</InfoLabel>
                  <InfoValue>
                    {trademark.registrationNumber &&
                    trademark.registrationNumber.length > 0
                      ? trademark.registrationNumber[0]
                      : "미등록"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>등록일</InfoLabel>
                  <InfoValue>
                    {trademark.registrationDate &&
                    trademark.registrationDate.length > 0
                      ? formatDateToDisplay(trademark.registrationDate[0])
                      : "미등록"}
                  </InfoValue>
                </InfoRow>
              </InfoGrid>
            )}

            {activeTab === "publication" && (
              <InfoGrid>
                <InfoRow>
                  <InfoLabel>공고번호</InfoLabel>
                  <InfoValue>{trademark.publicationNumber || "_"}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>공고일</InfoLabel>
                  <InfoValue>
                    {trademark.publicationDate
                      ? formatDateToDisplay(trademark.publicationDate)
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>등록공고번호</InfoLabel>
                  <InfoValue>
                    {trademark.registrationPubNumber || "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>등록공고일</InfoLabel>
                  <InfoValue>
                    {trademark.registrationPubDate
                      ? formatDateToDisplay(trademark.registrationPubDate)
                      : "_"}
                  </InfoValue>
                </InfoRow>
              </InfoGrid>
            )}

            {activeTab === "classification" && (
              <InfoGrid>
                <InfoRow>
                  <InfoLabel>주분류 코드</InfoLabel>
                  <InfoValue>
                    {trademark.asignProductMainCodeList &&
                    trademark.asignProductMainCodeList.length > 0
                      ? trademark.asignProductMainCodeList.join(", ") + "류"
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>부분류 코드</InfoLabel>
                  <InfoValue>
                    {trademark.asignProductSubCodeList &&
                    trademark.asignProductSubCodeList.length > 0
                      ? trademark.asignProductSubCodeList.join(", ")
                      : "_"}
                  </InfoValue>
                </InfoRow>
                {trademark.usClassCodeList &&
                  trademark.usClassCodeList.length > 0 && (
                    <InfoRow>
                      <InfoLabel>미국 분류 코드</InfoLabel>
                      <InfoValue>
                        {trademark.usClassCodeList.join(", ")}
                      </InfoValue>
                    </InfoRow>
                  )}
              </InfoGrid>
            )}

            {activeTab === "other" && (
              <InfoGrid>
                <InfoRow>
                  <InfoLabel>국제등록일</InfoLabel>
                  <InfoValue>
                    {trademark.internationalRegDate
                      ? formatDateToDisplay(trademark.internationalRegDate)
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>국제등록번호</InfoLabel>
                  <InfoValue>
                    {trademark.internationalRegNumbers &&
                    trademark.internationalRegNumbers.length > 0
                      ? trademark.internationalRegNumbers.join(", ")
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>우선권주장번호</InfoLabel>
                  <InfoValue>
                    {trademark.priorityClaimNumList &&
                    trademark.priorityClaimNumList.length > 0
                      ? trademark.priorityClaimNumList.join(", ")
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>우선권주장일자</InfoLabel>
                  <InfoValue>
                    {trademark.priorityClaimDateList &&
                    trademark.priorityClaimDateList.length > 0
                      ? trademark.priorityClaimDateList
                          .map((d) => formatDateToDisplay(d))
                          .join(", ")
                      : "_"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>비엔나 코드</InfoLabel>
                  <InfoValue>
                    {trademark.viennaCodeList &&
                    trademark.viennaCodeList.length > 0
                      ? trademark.viennaCodeList.join(", ")
                      : "_"}
                  </InfoValue>
                </InfoRow>
              </InfoGrid>
            )}
          </TabContent>
        </BottomContent>
      </BottomSection>
    </PageWrapper>
  );
}

export default DetailPage;
