import styled from "styled-components";

const SelectWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-label);

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const StyledSelect = styled.select`
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid var(--color-border-medium);
  border-radius: 8px;
  outline: none;
  background-color: var(--color-bg-primary);
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px var(--shadow-primary);
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 14px;
  }
`;

export default function Select({ label, options = [], ...props }) {
  return (
    <SelectWrapper>
      {label && <Label>{label}</Label>}
      <StyledSelect {...props}>
        <option value="all">전체</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </StyledSelect>
    </SelectWrapper>
  );
}
