import { useState } from "react";
import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { parseDate, formatDateYYMMDD } from "../../utils/dateFormat";
import { PRODUCT_CLASSIFICATIONS } from "../../utils/productClassifications";
import useTrademarkStore from "../../stores/trademarkStore";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const FilterContainer = styled.div`
  background-color: var(--color-bg-secondary);
  padding: 48px 24px;
  box-shadow: 0 1px 3px var(--shadow-light);

  @media (max-width: 768px) {
    padding: 32px 20px;
  }
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 130px 130px;
  gap: 18px;
  align-items: end;
  margin-top: 24px;

  @media (max-width: 1199px) and (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: stretch;
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    align-items: stretch;

    & > div:nth-child(1),
    & > div:nth-child(2),
    & > div:nth-child(3) {
      grid-column: 1 / -1;
    }
  }
`;

const DatePickerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-label);

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const DateRangeContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const StyledDatePicker = styled(DatePicker)`
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid var(--color-border-medium);
  border-radius: 8px;
  outline: none;
  width: 100%;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--shadow-primary);
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 14px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-start;
  align-items: end;

  @media (max-width: 1199px) and (min-width: 768px) {
    grid-column: 3 / 4;
    justify-content: flex-end;
  }

  @media (max-width: 767px) {
    justify-content: flex-end;
  }
`;

const ClassificationButtonWrapper = styled.div`
  width: 100%;

  @media (max-width: 1199px) {
    width: 130px;
    flex-shrink: 0;
  }
`;

const ClassificationHeader = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: start;
  align-items: center;

  @media (max-width: 1199px) {
    justify-content: start;
    align-items: start;
  }
`;

const ClassificationTitle = styled.h3`
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-label);
  text-align: start;

  @media (max-width: 1199px) {
    width: auto;
    flex: 1;
  }
`;

const SelectedCount = styled.span`
  color: var(--color-primary);
  margin-left: 8px;
  font-size: 14px;
`;

const ResetButton = styled(Button)`
  width: 130px;
`;

const ClassificationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 8px;
  max-height: ${(props) => (props.$collapsed ? "0" : "400px")};
  overflow: ${(props) => (props.$collapsed ? "hidden" : "auto")};
  transition: max-height 0.3s ease;
  padding: ${(props) => (props.$collapsed ? "0" : "12px")};
  background-color: var(--color-bg-primary);
  border-radius: 8px;
  margin-top: 12px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ClassificationButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 16px;
  border: 1px solid
    ${(props) =>
      props.$selected ? "var(--color-primary)" : "var(--color-border-light)"};
  border-radius: 8px;
  background-color: var(--color-bg-primary);
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover {
    border-color: var(--color-primary);
    background-color: var(--color-bg-secondary);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ClassCode = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: ${(props) =>
    props.$selected ? "var(--color-primary)" : "var(--color-text-primary)"};
  margin-bottom: 4px;

  ${(props) =>
    props.$selected &&
    `
    &::after {
      content: " ✓";
      margin-left: 4px;
    }
  `}
`;

const ClassName = styled.div`
  font-size: 11px;
  color: ${(props) =>
    props.$selected
      ? "var(--color-text-primary)"
      : "var(--color-text-secondary)"};
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export default function FilterPanel() {
  const { country, filters, setFilters, resetFilters } = useTrademarkStore();

  const [isClassificationExpanded, setIsClassificationExpanded] =
    useState(false);
  const statusOptions =
    country === "KR"
      ? [
          { value: "등록", label: "등록" },
          { value: "실효", label: "실효" },
          { value: "거절", label: "거절" },
          { value: "출원", label: "출원" },
        ]
      : [
          { value: "LIVE", label: "LIVE" },
          { value: "DEAD", label: "DEAD" },
        ];

  const handleClassificationChange = (code) => {
    const CurrentClasses = filters.productClasses || [];

    if (CurrentClasses.includes(code)) {
      setFilters({
        productClasses: CurrentClasses.filter((c) => c !== code),
      });
    } else {
      setFilters({
        productClasses: [...CurrentClasses, code],
      });
    }
  };

  return (
    <FilterContainer>
      <Input
        type="text"
        placeholder="검색어를 입력하세요"
        value={filters.keyword}
        onChange={(e) => setFilters({ keyword: e.target.value })}
      />
      <FilterGrid>
        <Input
          label="출원번호"
          placeholder="출원번호를 입력하세요"
          value={filters.applicationNumber}
          onChange={(e) => setFilters({ applicationNumber: e.target.value })}
        />

        <Select
          label="등록상태"
          options={statusOptions}
          value={filters.registerStatus}
          onChange={(e) => setFilters({ registerStatus: e.target.value })}
        />

        <DatePickerWrapper>
          <Label>출원일 기간</Label>
          <DateRangeContainer>
            <StyledDatePicker
              selected={filters.startDate ? parseDate(filters.startDate) : null}
              onChange={(date) =>
                setFilters({ startDate: formatDateYYMMDD(date) })
              }
              placeholderText="시작일"
              dateFormat="yyyy-MM-dd"
              isClearable
              showYearDropdown // 년도 선택 드롭다운 활성화
              showMonthDropdown // 월 선택 드롭다운 활성화
              dropdownMode="select" // select 모드
              yearDropdownItemNumber={100} // 현재 년도 기준 100년 범위 표시
              scrollableYearDropdown // 년도 드롭다운을 스크롤 가능하게
              maxDate={new Date()} // 오늘 이후 날짜 선택 불가
              popperPlacement="bottom-start"
            />
            <span>~</span>
            <StyledDatePicker
              selected={filters.endDate ? parseDate(filters.endDate) : null}
              onChange={(date) =>
                setFilters({ endDate: formatDateYYMMDD(date) })
              }
              placeholderText="종료일"
              dateFormat="yyyy-MM-dd"
              isClearable
              showYearDropdown // 년도 선택 드롭다운 활성화
              showMonthDropdown // 월 선택 드롭다운 활성화
              dropdownMode="select" // select 모드
              yearDropdownItemNumber={100} // 현재 년도 기준 100년 범위 표시
              scrollableYearDropdown // 년도 드롭다운을 스크롤 가능하게
              maxDate={new Date()} // 오늘 이후 날짜 선택 불가
              popperPlacement="bottom-start"
            />
          </DateRangeContainer>
        </DatePickerWrapper>

        <ClassificationHeader>
          <ClassificationTitle>
            상품 분류
            {filters.productClasses && filters.productClasses.length > 0 && (
              <SelectedCount>
                ({filters.productClasses.length}개 선택)
              </SelectedCount>
            )}
          </ClassificationTitle>
          <ClassificationButtonWrapper>
            <Button
              fullWidth
              size="large"
              onClick={() =>
                setIsClassificationExpanded(!isClassificationExpanded)
              }
            >
              {isClassificationExpanded ? "접기 ▲" : "펼치기 ▼"}
            </Button>
          </ClassificationButtonWrapper>
        </ClassificationHeader>

        <ButtonGroup>
          <ResetButton onClick={resetFilters}>초기화</ResetButton>
        </ButtonGroup>
      </FilterGrid>

      <ClassificationGrid $collapsed={!isClassificationExpanded}>
        {PRODUCT_CLASSIFICATIONS.map((classification) => {
          const isSelected =
            filters.productClasses?.includes(classification.code) || false;
          return (
            <ClassificationButton
              key={classification.code}
              type="button"
              $selected={isSelected}
              onClick={() => handleClassificationChange(classification.code)}
            >
              {" "}
              <ClassCode $selected={isSelected}>
                {" "}
                {classification.code}류{" "}
              </ClassCode>{" "}
              <ClassName $selected={isSelected}>
                {" "}
                {classification.name}{" "}
              </ClassName>{" "}
            </ClassificationButton>
          );
        })}
      </ClassificationGrid>
    </FilterContainer>
  );
}
