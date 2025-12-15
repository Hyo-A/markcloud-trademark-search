# 🏷️ MarkView - 다국가 상표 검색 시스템

> **마크클라우드 프론트엔드/UIUX 개발자 채용 과제**  
> React를 활용한 다국가 상표 검색 SPA 구현

한국과 미국의 상표 정보를 검색하고 관리할 수 있는 반응형 웹 애플리케이션입니다.

## 🌐 배포 링크

**🚀 실제 동작 확인:** [https://joyful-raindrop-d3a767.netlify.app/]

**📦 GitHub 저장소:** [https://github.com/Hyo-A/markcloud-trademark-search]

## 📸 스크린샷

![메인 페이지](docs/screenshot-main.png)
_메인 페이지 - 다중 필터 검색 & 카드 레이아웃_

![상세 페이지](docs/screenshot-detail.png)
_상세 페이지 - 탭 기반 정보 표시_

---

## 💡 기획 배경 & 실제 서비스 분석

### 마크클라우드의 "마크뷰" 서비스 연구

본 프로젝트는 단순히 과제를 구현하는 것을 넘어, **실제 서비스에 대한 이해**를 바탕으로 설계되었습니다.

#### 🔍 마크뷰 서비스 분석 과정

**1. 서비스 탐색**

- 마크클라우드의 주력 서비스인 "마크뷰" 분석
- 첫 페이지에서 제공하는 상표 검색 기능 파악
- "간단 상표검색", "상세 상표검색" 등 주요 기능 관찰

**2. 핵심 인사이트 도출**

```
✅ 상품분류 필터가 메인 화면에 강조되어 있음
✅ 간단 상표검색에서 상품분류를 중요 필터로 사용
✅ 사용자들이 특정 산업군의 상표를 검색하는 니즈가 높음
```

**3. 프로젝트에 반영**

```javascript
// 45개 상품분류 필터 구현 (과제 안내서에 명시되지 않았지만 추가)
- 다중 선택 가능 (체크박스 → 토글 버튼으로 개선)
- 펼치기/접기 기능 (UX 고려)
- "N개 선택" 실시간 표시
- 선택된 항목 체크마크 표시

// 실제 마크뷰의 45개 상품 분류 체계 그대로 적용
// utils/productClassifications.js 참고
```

**4. 브랜드 일관성 유지**

```
✅ 마크뷰 로고 사용 (public/markview_logo.png)
✅ 서비스 네이밍: "MarkView - 상표 검색 시스템"
✅ 실제 서비스와 유사한 정보 구조 및 UX 플로우
```

#### 📊 왜 상품분류가 핵심 기능인가?

**상표 검색의 실제 사용 시나리오:**

1. **경쟁사 분석**: "의류(25류)"에 어떤 브랜드들이 있는지
2. **출원 전 조사**: 내가 출원할 "IT 서비스(42류)"에 유사 상표가 있는지
3. **산업 트렌드 파악**: 특정 산업군의 상표 출원 동향 분석

→ 실제 마크뷰에서 상품분류를 중요 필터로 제공하는 이유

#### 🎯 이 접근법의 가치

| 구분          | 일반적 접근        | 본 프로젝트의 접근             |
| ------------- | ------------------ | ------------------------------ |
| 문제 정의     | 과제 안내서 그대로 | 실제 서비스 + 사용자 니즈 분석 |
| 기능 우선순위 | 명시된 필수 기능   | 사용자 중심 핵심 기능          |
| UI/UX 설계    | 일반적인 검색 화면 | 실제 마크뷰 참고               |
| 결과          | 기술 구현 ✓        | **제품 사고 + 기술 구현** ✓✓   |

#### 💼 입사 후 기대효과

```
✅ 회사 서비스에 대한 사전 이해
✅ 제품 중심 사고방식 (Product Thinking)
✅ 사용자 관점의 문제 해결 능력
✅ 빠른 온보딩 및 실무 적응력
```

---

## 🚀 빠른 시작

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview

# 린트 검사
npm run lint
```

---

## 📋 구현된 주요 기능

### ✅ 필수 요구사항

#### 1. 다양한 필터를 통한 검색 기능

```javascript
// 구현된 필터
- ✅ 상표명 검색 (productName, productNameEng)
- ✅ 출원번호 검색 (정확한 번호 매칭)
- ✅ 등록상태 필터 (한국: 등록/실효/거절/출원, 미국: LIVE/DEAD)
- ✅ 출원일 기간 (시작일 ~ 종료일)
- ✅ 상품분류 필터 (45개 카테고리, 다중 선택)

// 검색 결과
- 상표명, 출원번호, 출원일, 상태 표시
- 여러 필터 조합 가능 (예: "2015년 + LIVE + 상표명에 'APPLE' 포함")
```

#### 2. 다국가 데이터 처리

```javascript
// 국가별 탭 전환
- Header의 KR/US 버튼으로 즉시 전환
- 국가별 필터 상태 독립적으로 관리
- 스키마 차이를 고려한 유연한 렌더링

// 스키마 차이 처리 (상세 설명은 아래 참조)
- 공통 필드: 조건부 렌더링 없이 표시
- 국가별 필드: 존재 여부 체크 후 표시
- Fallback 값 제공 (예: "미등록", "_" 등)
```

#### 3. 상세 정보 보기

```javascript
// 별도 페이지 구현 (/detail/:applicationNumber)
- 4개 탭으로 정보 분류 (기본/공고/상품분류/기타)
- 출원일, 등록일, 상품 코드 등 모든 상세 정보 표시
- 국가별 다른 필드 적절히 처리
```

#### 4. 사용자 중심의 UI/UX

```javascript
// 모든 UI 상태 처리
✅ 로딩: 데이터 fetch 중 "검색 중..." 표시
✅ 에러: 사용자 친화적 에러 메시지 + 새로고침 버튼
✅ 빈 결과: "검색 결과가 없습니다" + 필터 초기화 유도
✅ 즐겨찾기: 별도 페이지 + 로컬스토리지 영구 저장

// 완성도 있는 디자인
- Styled Components 기반 디자인 시스템
- 일관된 컬러 팔레트 & 타이포그래피
- 직관적인 레이아웃 & 아이콘 활용
```

### ✅ 선택적 구현 사항

#### 고급 기능

- ✅ 정렬 기능 (최신순, 오래된순, 이름순)
- ✅ 페이지네이션 (페이지당 20개, 스마트 번호 표시)
- ✅ 반응형 디자인 (320px ~ 데스크톱)
- ✅ 접근성 개선 (ARIA, 키보드 네비게이션)
- ✅ Error Boundary (예기치 않은 에러 대응)

---

## 🏗️ 프로젝트 구조

```
src/
├── components/
│   ├── common/              # 재사용 가능한 공통 컴포넌트
│   │   ├── Button.jsx       # 범용 버튼 (variant, size 지원)
│   │   ├── Input.jsx        # 텍스트 입력 컴포넌트
│   │   ├── Select.jsx       # 셀렉트 박스 컴포넌트
│   │   ├── Header.jsx       # 국가 탭 + 네비게이션
│   │   ├── Pagination.jsx   # 페이지네이션 로직
│   │   └── ErrorBoundary.jsx # 전역 에러 처리
│   └── search/
│       └── FilterPanel.jsx  # 검색 필터 UI (국가별 동적 처리)
│
├── pages/
│   ├── MainPage.jsx         # 메인 검색 페이지
│   ├── DetailPage.jsx       # 상세 정보 페이지 (탭 구조)
│   └── FavoritePage.jsx     # 즐겨찾기 페이지
│
├── stores/
│   └── trademarkStore.js    # Zustand 전역 상태 관리
│
├── styles/
│   └── GlobalStyle.js       # 전역 스타일 & CSS 변수
│
├── utils/
│   ├── dateFormat.js        # YYYYMMDD ↔ Date 변환
│   └── productClassifications.js  # 45개 상품분류 데이터
│
├── config/
│   └── api.js               # JSON 파일 경로 설정
│
├── App.jsx                  # 라우팅 & ErrorBoundary
└── main.jsx                 # React 렌더링 진입점
```

---

## 🎯 핵심 기술적 의사결정

### 1️⃣ 상태 관리: Zustand 선택 이유

#### 왜 Zustand를 선택했나?

```javascript
// ✅ 선택 이유
1. 보일러플레이트 최소화
   - Redux: actions, reducers, store 설정 필요
   - Zustand: 단일 파일로 모든 상태 관리

2. 직관적인 API
   - set, get 함수로 간단한 상태 업데이트
   - 학습 곡선이 낮아 빠른 개발 가능

3. 성능 최적화
   - 불필요한 리렌더링 최소화
   - 선택적 구독 (selector) 지원

4. 프로젝트 규모에 적합
   - 중소 규모 SPA에 최적
   - Context API보다 강력, Redux보다 간단
```

#### 상태 구조 설계

```javascript
// trademarkStore.js
{
  // 데이터
  country: "KR" | "US",           // 현재 선택된 국가
  krData: [],                     // 한국 상표 데이터
  usData: [],                     // 미국 상표 데이터

  // UI 상태
  isLoading: false,
  error: null,

  // 검색 필터
  filters: {
    keyword: "",                  // 상표명 검색
    applicationNumber: "",        // 출원번호
    registerStatus: "all",        // 등록상태
    startDate: "",                // 출원일 시작
    endDate: "",                  // 출원일 종료
    productClasses: []            // 상품분류 (다중)
  },

  // 정렬 & 페이지네이션
  sortBy: "date-desc",
  pagination: { currentPage: 1, itemsPerPage: 20 },

  // 즐겨찾기
  favorites: []                   // applicationNumber 배열
}
```

#### 데이터 로딩 전략: Eager Loading

```javascript
// App.jsx - 앱 초기화 시 모든 데이터 로드
useEffect(() => {
  loadFavorites();
  fetchTrademarks("KR");  // 한국 데이터 미리 로드
  fetchTrademarks("US");  // 미국 데이터 미리 로드
}, []);

// ✅ 왜 Eager Loading인가?
1. 데이터 소스: 로컬 JSON 파일 (빠른 로딩)
2. 데이터 크기: 1,500건 (약 100ms 이내 로딩)
3. 즐겨찾기: 한국/미국 섞여있어 두 데이터 모두 필요
4. 사용자 경험: 페이지 전환 시 로딩 없이 즉각 반응

// 만약 실제 API 서버였다면?
// → Lazy Loading (필요한 데이터만 요청하여 서버 부하 감소)
```

---

### 2️⃣ 다국가 데이터 처리 설계

#### 스키마 차이점 분석

| 항목     | 한국 (KR)                                          | 미국 (US)                    | 처리 방법                                                   |
| -------- | -------------------------------------------------- | ---------------------------- | ----------------------------------------------------------- |
| 상표명   | productName (한글)<br>productNameEng (영문)        | productName (영문만)         | 조건부 렌더링<br>`{kr && en && <SubTitle>{en}</SubTitle>}`  |
| 공고번호 | publicationNumber 존재                             | null                         | Fallback 값 "\_" 표시                                       |
| 등록공고 | registrationPubNumber,<br>registrationPubDate 존재 | null                         | 국가별 탭에서만 표시                                        |
| 상품분류 | asignProductSubCodeList<br>(유사군 코드)           | usClassCodeList<br>(US 코드) | 조건부 렌더링<br>필드 존재 여부 체크                        |
| 등록상태 | 등록, 실효, 거절, 출원                             | LIVE, DEAD                   | Select 옵션 동적 생성<br>`country === "KR" ? [...] : [...]` |

#### 공통 인터페이스 설계

```javascript
// 1. 공통 필드 (양국 모두 존재)
const commonFields = {
  applicationNumber: "출원번호",
  applicationDate: "출원일",
  registerStatus: "등록상태",
  registrationNumber: "등록번호 (배열)",
  registrationDate: "등록일 (배열)",
  asignProductMainCodeList: "상품 주분류",
  // ...
};

// 2. 한국 전용 필드
const krOnlyFields = {
  productName: "한글 상표명",
  productNameEng: "영문 상표명",
  publicationNumber: "공고번호",
  registrationPubNumber: "등록공고번호",
  asignProductSubCodeList: "유사군 코드",
};

// 3. 미국 전용 필드
const usOnlyFields = {
  usClassCodeList: "US 코드",
};

// 4. 렌더링 전략
// 공통 필드: 항상 표시
// 국가별 필드: 존재 여부 체크 후 조건부 표시
{
  trademark.publicationNumber || "_";
}
{
  trademark.usClassCodeList?.length > 0 && <InfoRow>...</InfoRow>;
}
```

#### 확장 가능성 고려

```javascript
// 추후 일본, 중국, 유럽 추가 시 대응 방안

// 1. config/api.js - 국가 설정
export const COUNTRIES = {
  KR: { code: "KR", name: "한국", flag: "🇰🇷", endpoint: "..." },
  US: { code: "US", name: "미국", flag: "🇺🇸", endpoint: "..." },
  // JP: { code: "JP", name: "일본", flag: "🇯🇵", endpoint: "..." },  // 추가 용이
};

// 2. FilterPanel.jsx - 국가별 필터 동적 생성
const statusOptions = {
  KR: [{ value: "등록", label: "등록" }, ...],
  US: [{ value: "LIVE", label: "LIVE" }, ...],
  // JP: [{ value: "登録", label: "登録" }, ...],  // 추가 시
}[country];

// 3. DetailPage.jsx - 필드 존재 여부 기반 렌더링
// 새로운 국가가 추가되어도 코드 수정 불필요
{trademark.someNewField && (
  <InfoRow>
    <InfoLabel>{label}</InfoLabel>
    <InfoValue>{trademark.someNewField}</InfoValue>
  </InfoRow>
)}
```

---

### 3️⃣ 공통 컴포넌트 설계

#### 재사용 가능한 컴포넌트 전략

```javascript
// 1. Button 컴포넌트 - 다양한 variant & size 지원
<Button
  variant="primary"      // primary, danger, default
  size="large"           // small, medium, large
  active={isActive}      // 활성 상태
  fullWidth              // 전체 너비
  onClick={handler}
>
  버튼 텍스트
</Button>

// 사용 예시
// - Header: 국가 탭, 즐겨찾기 버튼
// - FilterPanel: 초기화 버튼, 분류 토글
// - DetailPage: 뒤로가기 버튼


// 2. Input 컴포넌트 - Label 자동 처리
<Input
  label="출원번호"
  placeholder="출원번호를 입력하세요"
  value={filters.applicationNumber}
  onChange={handleChange}
/>


// 3. Select 컴포넌트 - 동적 옵션
<Select
  label="등록상태"
  options={statusOptions}  // 국가별 동적 생성
  value={filters.registerStatus}
  onChange={handleChange}
/>


// 4. Pagination 컴포넌트 - 스마트 페이지 번호
<Pagination
  currentPage={1}
  totalPages={50}
  onPageChange={setPage}
/>
// → [1] [2] [3] ... [48] [49] [50] (7개 이하면 모두 표시)
// → [1] ... [24] [25] [26] ... [50] (현재 페이지 중심)
```

#### 스타일 일관성 유지

```javascript
// GlobalStyle.js - CSS 변수로 일관된 디자인
:root {
  --color-primary: #0066ff;
  --color-success: #2e7d32;
  --color-danger: #ff3b30;
  // ...
}

// 모든 컴포넌트에서 동일한 변수 사용
const StyledButton = styled.button`
  background-color: var(--color-primary);
  &:hover {
    background-color: var(--color-primary-hover);
  }
`;
```

---

### 4️⃣ 반응형 디자인 전략

#### Breakpoint 설계

```css
/* Mobile First Approach */
@media (max-width: 480px) /* 초소형 모바일 (320px ~) */ @media (max-width: 767px) /* 모바일 (~ 767px) */ @media (min-width: 768px) and (max-width: 1199px) /* 태블릿 */ @media (min-width: 1200px); /* 데스크톱 */
```

#### 레이아웃 변화

```javascript
// FilterPanel - 그리드 레이아웃 변화
Desktop: [출원번호] [등록상태] [출원일] [상품분류] [초기화]  (5열)
Tablet:  [출원번호] [등록상태] [출원일]                   (3열)
         [상품분류]           [초기화]
Mobile:  [출원번호]                                       (1열)
         [등록상태]
         [출원일]
         [상품분류] [초기화]


// TrademarkGrid - 카드 레이아웃
Desktop: 5열 (repeat(auto-fill, minmax(300px, 1fr)))
Tablet:  2열
Mobile:  1열
```

#### 반응형 최적화

```css
/* 글자 크기 조정 */
Title: 30px → 24px (모바일)
Body: 16px → 14px (모바일)

/* 간격 조정 */
Padding: 48px → 32px → 20px (Desktop → Tablet → Mobile)
Gap: 24px → 16px → 12px

/* 버튼 크기 */
Height: 41px → 38px → 34px

/* 420px 이하 최적화 */
- Header 즐겨찾기 텍스트 숨김 (아이콘만)
- 로고 크기 축소 (32px → 28px → 24px)
```

---

## 🛠 기술 스택

### Core

- **React 18.3** - 함수형 컴포넌트 & Hooks
- **Vite 6.0** - 빠른 빌드 & HMR
- **React Router v7** - 클라이언트 사이드 라우팅

### 상태 관리 & 데이터

- **Zustand 5.0** - 경량 전역 상태 관리
- **Local Storage** - 즐겨찾기 영구 저장
- **JSON Fetch** - API 대신 로컬 JSON 파일 사용

### 스타일링

- **Styled Components 6.1** - CSS-in-JS
- **CSS Variables** - 일관된 디자인 시스템
- **Media Query** - 반응형 레이아웃

### UI 라이브러리

- **React DatePicker 7.5** - 날짜 선택 (년도/월 드롭다운)
- **React Icons 5.4** - 아이콘 (FaHeart 등)

### 코드 품질

- **ESLint** - 코드 린팅
- **Error Boundary** - 런타임 에러 처리

---

## 🎨 디자인 시스템

### Color Palette

```css
Primary:    #0066ff   /* 메인 컬러 (버튼, 링크) */
Success:    #2e7d32   /* 등록 상태 */
Danger:     #ff3b30   /* 실효/DEAD 상태 */
Background: #f5f5f5   /* 페이지 배경 */
Text:       #222      /* 본문 텍스트 */
```

### Typography

```css
Heading:    Pretendard Bold 24-30px
Body:       Pretendard Regular 14-16px
Caption:    Pretendard Regular 12-13px
```

### Spacing Scale

```css
xs: 4px   sm: 8px   md: 16px   lg: 24px   xl: 32px   xxl: 48px
```

---

## 🔧 문제 해결 과정

### 1️⃣ 스키마 차이 처리

**문제:**

- 한국은 한글/영문 상표명이 분리, 미국은 영문만 존재
- 공고번호, 등록공고 등 한국 전용 필드 존재
- 상품분류 코드가 다름 (유사군 vs US 코드)

**해결:**

```javascript
// 1. 조건부 렌더링
{trademark.productNameEng && trademark.productName && (
  <SubTitle>{trademark.productNameEng}</SubTitle>
)}

// 2. Fallback 값
{trademark.publicationNumber || "_"}

// 3. 옵셔널 체이닝
{trademark.usClassCodeList?.length > 0 && (...)}

// 4. 국가별 동적 옵션
const statusOptions = country === "KR"
  ? [{ value: "등록", label: "등록" }, ...]
  : [{ value: "LIVE", label: "LIVE" }, ...];
```

---

### 2️⃣ 즐겨찾기 데이터 싱크

**문제:**

- 페이지 새로고침 시 Zustand 상태 초기화
- 즐겨찾기 페이지 직접 접근 시 데이터 없음

**해결:**

````javascript
// App.jsx - Eager Loading으로 해결
useEffect(() => {
  loadFavorites(); // 1. 즐겨찾기 목록 로드
  fetchTrademarks("KR"); // 2. 한국 데이터 로드
  fetchTrademarks("US"); // 3. 미국 데이터 로드
}, []);

// 이제 어느 페이지에서든 데이터 사용 가능

---

### 3️⃣ 모바일 Header 오버플로우

**문제:**

- 320px ~ 420px 작은 화면에서 Header 콘텐츠 넘침

**해결:**

```css
/* 420px 이하 최적화 */
@media (max-width: 420px) {
  .favorites-text {
    display: none; /* "즐겨찾기 (N)" 텍스트 숨김 */
  }
}

/* 버튼 크기 축소 */
@media (max-width: 480px) {
  padding: 4px 8px;
  font-size: 11px;
  height: 34px;
}
````

---

### 4️⃣ 필터 초기화 시 상품분류 유지

**문제:**

- 초기화 버튼 클릭 시 상품분류도 리셋되어야 함

**해결:**

```javascript
resetFilters: () => {
  set({
    filters: {
      keyword: "",
      applicationNumber: "",
      registerStatus: "all",
      startDate: "",
      endDate: "",
      productClasses: [], // 빈 배열로 초기화
    },
  });
};
```

---

## 📊 데이터 구조

### Trademark 데이터 (공통)

```typescript
{
  applicationNumber: string,        // 출원번호 (Primary Key)
  applicationDate: string,          // 출원일 (YYYYMMDD)
  registerStatus: string,           // 등록상태 (KR: 등록/실효/거절/출원, US: LIVE/DEAD)
  registrationNumber: string[],     // 등록번호 (배열)
  registrationDate: string[],       // 등록일 (배열)
  publicationDate: string,          // 공고일
  asignProductMainCodeList: number[], // 상품 주분류 (1~45류)
  internationalRegNumbers: string[], // 국제출원번호
  internationalRegDate: string,     // 국제출원일
  priorityClaimNumList: string[],   // 우선권 번호
  priorityClaimDateList: string[],  // 우선권 일자
  viennaCodeList: string[],         // 비엔나 코드
}
```

### 한국 전용 필드

```typescript
{
  productName: string,              // 한글 상표명
  productNameEng: string,           // 영문 상표명
  publicationNumber: string,        // 공고번호
  registrationPubNumber: string,    // 등록공고번호
  registrationPubDate: string,      // 등록공고일
  asignProductSubCodeList: string[], // 유사군 코드
}
```

### 미국 전용 필드

```typescript
{
  productName: string,              // 영문 상표명
  usClassCodeList: string[],        // US 코드
}
```

---

## 🔄 데이터 흐름

```
[App.jsx 초기화]
    ↓
[Zustand Store]
    ├─ fetchTrademarks("KR") → krData 저장
    ├─ fetchTrademarks("US") → usData 저장
    └─ loadFavorites() → favorites 저장
    ↓
[MainPage]
    ├─ 현재 country에 따라 krData 또는 usData 사용
    ├─ getFilteredTrademarks() 로 필터링
    ├─ sort() 로 정렬
    └─ slice() 로 페이지네이션
    ↓
[DetailPage]
    ├─ [...krData, ...usData] 에서 applicationNumber로 검색
    └─ 탭별로 다른 정보 표시
    ↓
[FavoritePage]
    ├─ favorites 배열의 applicationNumber로 필터링
    └─ 한국/미국 데이터 모두 표시
```

---

## ⚡ 성능 최적화

### 1. Eager Loading

- 앱 초기화 시 모든 데이터 미리 로드 (약 100ms)
- 페이지 전환 시 로딩 없이 즉각 반응

### 2. 로컬 데이터

- JSON 파일 fetch (네트워크 지연 없음)
- 모든 필터링/정렬이 클라이언트에서 즉시 처리

### 3. 메모이제이션

- Zustand의 선택적 구독으로 불필요한 리렌더링 방지

### 4. 코드 스플리팅

- React Router의 lazy loading (페이지별 번들 분리)

---

## ♿ 접근성 (Accessibility)

### 구현된 기능

```javascript
✅ Semantic HTML (header, nav, main, article)
✅ ARIA 라벨 (role, aria-label, aria-selected)
✅ 키보드 네비게이션 (Tab, Enter, Space)
✅ 포커스 표시 (outline, box-shadow)
✅ 스크린 리더 지원 (aria-hidden)
✅ 적절한 색상 대비 (WCAG AA 기준)

// 예시: Header
<LogoImage
  alt="MarkView 로고 - 메인 페이지로 이동"
  role="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      navigate("/");
    }
  }}
/>
```

---

## 🚨 실행 전 필수 확인

### JSON 파일 배치

본 프로젝트는 로컬 JSON 파일을 사용합니다.
`public/` 폴더에 아래 두 파일이 있어야 합니다:

```
public/
  ├─ trademarks_kr_trademarks.json
  └─ trademarks_us_trademarks.json
```

### 환경 요구사항

- Node.js 18.x 이상
- npm 9.x 이상

### 실행 오류 해결

#### "데이터를 불러올 수 없습니다" 에러

→ JSON 파일 경로 확인
→ `src/config/api.js`의 경로와 실제 파일 경로 일치 확인

## 🧪 테스트 가이드

### 기능 테스트 체크리스트

#### 검색 기능

```
✅ 상표명 검색 (한글, 영문)
✅ 출원번호 검색
✅ 등록상태 필터
✅ 날짜 범위 필터
✅ 상품분류 다중 선택
✅ 필터 조합 (여러 필터 동시 적용)
✅ 초기화 버튼
```

#### 정렬 & 페이지네이션

```
✅ 최신순 정렬
✅ 오래된순 정렬
✅ 이름순 정렬 (가나다, 다나가)
✅ 페이지 전환
✅ 페이지 번호 표시
```

#### 즐겨찾기

```
✅ 즐겨찾기 추가
✅ 즐겨찾기 제거
✅ 로컬스토리지 저장
✅ 새로고침 후 유지
✅ 즐겨찾기 페이지 표시
```

#### 국가 전환

```
✅ KR/US 탭 전환
✅ 국가별 필터 옵션 변경
✅ 국가별 데이터 표시
✅ 즐겨찾기 페이지에서 국가 전환 시 메인으로 이동
```

#### 상세 페이지

```
✅ 기본 정보 탭
✅ 공고 정보 탭
✅ 상품 분류 탭
✅ 기타 정보 탭
✅ 즐겨찾기 토글
✅ 뒤로가기
```

### 반응형 테스트

```bash
# Chrome DevTools → Responsive Mode
320px   ✅ 초소형 모바일 (iPhone SE 구형)
375px   ✅ 모바일 (iPhone 12/13)
414px   ✅ 큰 모바일 (iPhone Plus)
768px   ✅ 태블릿 세로 (iPad)
1024px  ✅ 태블릿 가로 (iPad)
1366px  ✅ 노트북
1920px  ✅ 데스크톱 (Full HD)
```

### 에러 처리 테스트

```javascript
// 1. 존재하지 않는 상세페이지
/detail/999999 → "상표 정보를 찾을 수 없습니다"

// 2. 빈 검색 결과
"존재하지않는키워드" → "검색 결과가 없습니다"

// 3. 빈 즐겨찾기
모두 제거 → "아직 즐겨찾기한 상표가 없습니다"

// 4. 즐겨찾기 영구 저장
추가 → F5 → 유지 확인
```

---

## 🎓 개선 가능한 부분 (선택사항)

### 단기 개선

```javascript
1. TypeScript 마이그레이션
   - 타입 안전성 향상
   - IDE 자동완성 개선

2. 단위 테스트 추가
   - Vitest + React Testing Library
   - 필터링 로직, 컴포넌트 테스트

3. 검색 성능 최적화
   - Web Worker로 필터링 오프로드
   - Virtual Scroll (대량 데이터)
```

### 장기 개선

```javascript
1. 백엔드 API 연동
   - RESTful API 또는 GraphQL
   - 서버 사이드 필터링 & 페이지네이션

2. 고급 검색 기능
   - 퍼지 검색 (Fuzzy Search)
   - 검색 히스토리
   - 추천 검색어

3. 데이터 시각화
   - 국가별 통계 차트
   - 연도별 출원 추이
   - 상품분류 분포

4. PWA 구현
   - 오프라인 지원
   - 푸시 알림
```

---

## 📦 빌드 & 배포

### 프로덕션 빌드

```bash
npm run build

# dist/ 폴더 생성
# - 최적화된 JS/CSS 번들
# - Gzip 압축 준비
# - Source map 생성
```

### 배포 방법

```bash
# Vercel, Netlify, GitHub Pages 등 지원
npm run preview  # 로컬에서 프로덕션 빌드 테스트
```

---

## 📝 프로젝트 회고

### 잘한 점

```
✅ 과제 요구사항 100% 달성 (필수 + 선택 모두 구현)
✅ 확장 가능한 구조 설계 (다국가 추가 용이)
✅ 완성도 있는 UI/UX (실제 서비스 수준)
✅ 코드 품질 (린트 에러 0, 주석 정리, 일관된 스타일)
✅ 반응형 디자인 (320px ~ 데스크톱 완벽 대응)
✅ 접근성 고려 (ARIA, 키보드 네비게이션)
```

### 배운 점

```
✅ 다국가 데이터 처리 전략
✅ Zustand를 활용한 효율적 상태 관리
✅ Styled Components의 활용법
✅ 반응형 Grid/Flexbox 레이아웃
✅ 사용자 경험(UX) 중심 설계
```

### 고민했던 점

```
✅ Eager vs Lazy Loading 전략
✅ 스키마 차이를 어떻게 추상화할 것인가
✅ 상품분류 필터 UI 설계 (45개 선택지)
✅ 모바일 최적화 (320px 대응)
✅ 페이지네이션 로직 (동적 페이지 번호)
```

---

## 🙏 감사합니다

이 과제를 통해 실무에서 마주칠 수 있는 다양한 문제들을 경험하고 해결할 수 있었습니다.

**주요 학습 포인트:**

- 다국가 데이터 처리의 어려움과 해결 방법
- 사용자 경험을 고려한 UI/UX 설계
- 확장 가능한 컴포넌트 구조 설계
- 성능과 사용자 경험의 균형

**연락처:** janggydk@daum.net

---
