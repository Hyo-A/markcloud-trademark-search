import styled from "styled-components";

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border-light);
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 4px;
    margin-top: 24px;
    padding-top: 16px;
  }
`;

const PageButton = styled.button`
  padding: 8px 12px;
  min-width: 40px;
  border: 1px solid var(--color-border-medium);
  border-radius: 6px;
  background-color: ${(props) =>
    props.$active ? "var(--color-primary)" : "var(--color-bg-secondary)"};
  color: ${(props) =>
    props.$active ? "white" : "var(--color-text-secondary)"};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background-color: var(--color-primary);
    color: var(--color-bg-primary);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    padding: 6px 10px;
    font-size: 14px;
  }
`;

const PageInfo = styled.span`
  padding: 0px 16px;
  font-size: 14px;
  color: var(--color-text-secondary);

  @media (max-width: 768px) {
    width: 100%;
    text-align: center;
    padding: 8px 0px;
  }
`;

const Ellipsis = styled.span`
  padding: 8px 12px;
  color: var(--color-text-tertiary);
  user-select: none;
`;

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <PaginationContainer>
      <PageButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ←이전
      </PageButton>

      {getPageNumbers().map((page, index) => {
        if (page === "...") {
          return <Ellipsis key={`ellipsis-${index}`}>...</Ellipsis>;
        }

        return (
          <PageButton
            key={page}
            $active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </PageButton>
        );
      })}

      <PageButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        다음→
      </PageButton>

      <PageInfo>
        {currentPage} / {totalPages} 페이지
      </PageInfo>
    </PaginationContainer>
  );
}
