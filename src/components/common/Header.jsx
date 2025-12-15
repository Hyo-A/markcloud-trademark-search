import { useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import { FaHeart } from "react-icons/fa";
import useTrademarkStore from "../../stores/trademarkStore";
import { COUNTRIES } from "../../config/api";
import Button from "./Button";

const HeaderContainer = styled.header`
  background-color: var(--color-bg-primary);
  padding: 16px 0px;
  margin-bottom: 4px;

  @media (max-width: 768px) {
    padding: 12px 0px;
  }
`;

const HeaderInner = styled.div`
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    padding: 0 20px;
    gap: 16px;
  }

  @media (max-width: 480px) {
    padding: 0 12px;
    gap: 8px;
  }
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    gap: 16px;
  }

  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const LogoImage = styled.img`
  height: 32px;
  cursor: pointer;

  @media (max-width: 768px) {
    height: 28px;
  }

  @media (max-width: 480px) {
    height: 24px;
  }
`;

const CountryTabContainer = styled.div`
  display: flex;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 6px;
  }

  @media (max-width: 480px) {
    gap: 4px;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-shrink: 0;
`;

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { favorites, country, setCountry } = useTrademarkStore();

  const handleCountryChange = (newCountry) => {
    setCountry(newCountry);

    if (
      location.pathname === "/favorites" ||
      location.pathname.includes("/detail")
    ) {
      navigate("/");
    }
  };

  return (
    <HeaderContainer role="banner">
      <HeaderInner>
        <LeftGroup>
          <LogoImage
            src="/markview_logo.png"
            alt="MarkView 로고 - 메인 페이지로 이동"
            onClick={() => navigate("/")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate("/");
              }
            }}
          />

          <CountryTabContainer role="tablist" aria-label="국가 선택">
            {Object.values(COUNTRIES).map((countryData) => (
              <Button
                key={countryData.code}
                $active={country === countryData.code}
                onClick={() => handleCountryChange(countryData.code)}
                $size="small"
                role="tab"
                aria-selected={country === countryData.code}
                aria-label={`${countryData.name} 상표 검색`}
              >
                {countryData.flag} {countryData.name}
              </Button>
            ))}
          </CountryTabContainer>
        </LeftGroup>

        <Nav role="navigation" aria-label="메인 네비게이션">
          <Button
            active={location.pathname === "/favorites"}
            onClick={() => navigate("/favorites")}
            $size="small"
            aria-label={`즐겨찾기 페이지로 이동 (${favorites.length}개 저장됨)`}
          >
            <FaHeart aria-hidden="true" />
            <span className="favorites-text">
              즐겨찾기 ({favorites.length})
            </span>
          </Button>
        </Nav>
      </HeaderInner>
    </HeaderContainer>
  );
}
