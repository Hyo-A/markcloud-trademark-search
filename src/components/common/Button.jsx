import styled from "styled-components";

const StyledButton = styled.button`
  /* 기본 스타일 */
  padding: ${(props) => {
    if (props.$size === "small") return "6px 12px";
    if (props.$size === "large") return "12px 24px";
    return "8px 16px"; // medium (기본)
  }};

  font-size: 13px;
  font-weight: 600;
  border: 1px solid var(--color-button-gray);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  /* variant별 색상 */
  background-color: ${(props) => {
    if (props.$active) return "var(--color-primary)";
    if (props.$variant === "primary") return "var(--color-primary)";
    if (props.$variant === "danger") return "var(--color-danger)";
    return "var(--color-button-gray)"; // default, secondary
  }};

  color: ${(props) => {
    if (props.$active) return "white";
    if (props.$variant === "primary") return "white";
    if (props.$variant === "danger") return "white";
    return "var(--color-text-secondary)"; // default
  }};

  border-color: ${(props) => {
    if (props.$active) return "var(--color-primary)";
    return "var(--color-button-gray)";
  }};

  /* 호버 효과 */
  &:hover:not(:disabled) {
    color: ${(props) => {
      if (props.$active) return "white";
      return "var(--color-text-primary)";
    }};
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--shadow-primary);
  }

  /* 비활성화 */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* 너비 옵션 */
  width: ${(props) => (props.$fullWidth ? "100%" : "auto")};
  height: 41px;

  /* 아이콘과 텍스트 정렬 */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  /* 반응형 */
  @media (max-width: 768px) {
    padding: ${(props) => {
      if (props.$size === "small") return "5px 10px";
      if (props.$size === "large") return "10px 20px";
      return "7px 14px";
    }};
    font-size: 12px;
    height: 38px;
    gap: 6px;
  }

  @media (max-width: 480px) {
    padding: ${(props) => {
      if (props.$size === "small") return "4px 8px";
      if (props.$size === "large") return "8px 16px";
      return "6px 12px";
    }};
    font-size: 11px;
    height: 34px;
    gap: 4px;
  }
`;

export default function Button({
  children,
  variant = "default", // default, primary, danger
  size = "medium", // small, medium, large
  active = false, // active 상태
  fullWidth = false, // 전체 너비
  ...props
}) {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $active={active}
      $fullWidth={fullWidth}
      {...props}
    >
      {children}
    </StyledButton>
  );
}
