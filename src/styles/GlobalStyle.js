import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  /* 1. CSS 리셋 - 브라우저 기본 스타일 초기화 */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  /* 2. 기본 폰트 및 배경 설정 */
  body {
    font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: #FFFFFF;
    color: #1A1A1A;
    line-height: 1.6;
  }

  /* 3. 링크 스타일 초기화 */
  a {
    text-decoration: none;
    color: inherit;
  }

  /* 4. 버튼 스타일 초기화 */
  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
  }

  /* 5. 리스트 스타일 초기화 */
  ul, ol {
    list-style: none;
  }

  :root {
    /* Primary Colors */
    --color-primary: #0066ff;
    --color-primary-hover: #357abd;
    --color-primary-light: #4a90e2;
    
    /* Status Colors */
    --color-success: #2e7d32;
    --color-success-bg: #e8f5e9;
    --color-danger: #ff3b30;
    --color-danger-light: #c62828;
    --color-danger-bg: #ffebee;
    
    /* Heart Icon */
    --color-heart-red: #e64e4e;
    --color-heart-gray: #d1d1d1;
    
    /* Background Colors */
    --color-bg-primary: #ffffff;
    --color-bg-secondary: #f5f5f5;
    --color-bg-transparent: #ffffff7f;
    
    /* Border Colors */
    --color-border-light: #e5e5e5;
    --color-border-medium: #e0e0e0;
    
    /* Text Colors */
    --color-text-primary: #222;
    --color-text-secondary: #666;
    --color-text-tertiary: #999;
    --color-text-label: #444;
    
    /* Button/Interactive Colors */
    --color-button-secondary: #e0e0e0;
    --color-button-gray: #d9d9d9;
    
    /* Shadows */
    --shadow-light: rgba(0, 0, 0, 0.1);
    --shadow-primary: rgba(0, 102, 255, 0.1);
    --shadow-button: rgba(74, 144, 226, 0.3);
  }

  .react-datepicker__month-dropdown-container,
.react-datepicker__year-dropdown-container {
  margin: 0 4px; 
}

  .react-datepicker-popper {
    z-index: 100;
  }

  .react-datepicker__year-select,
.react-datepicker__month-select {
  padding: 6px 12px;
  font-size: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  outline: none;
  margin-top: 8px;
}

.react-datepicker__year-select:focus,
.react-datepicker__month-select:focus {
  border-color: var(--color-primary);
}

  /* 아주 작은 화면에서 즐겨찾기 텍스트 숨기기 (아이콘만 표시) */
  @media (max-width: 420px) {
    .favorites-text {
      display: none;
    }
  }
`;

export default GlobalStyle;
