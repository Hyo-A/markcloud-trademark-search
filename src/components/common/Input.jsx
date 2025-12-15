import styled from "styled-components";

const InputWrapper = styled.div`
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

const StyledInput = styled.input`
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid var(--color-border-medium);
  border-radius: 8px;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--shadow-primary);
  }

  &::placeholder {
    color: var(--color-text-tertiary);
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 14px;
  }
`;

export default function Input({ label, ...props }) {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledInput {...props} />
    </InputWrapper>
  );
}
