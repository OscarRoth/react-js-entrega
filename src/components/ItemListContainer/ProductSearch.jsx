
import styled from "styled-components";

const SearchContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 1.5rem auto;
  padding: 0 1rem;
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 0.9rem 1rem;
  font-size: 1rem;
  background: var(--card);
  color: #ffffff;
  border: 1px solid var(--border);
  border-radius: 8px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: var(--primary);
  }

  &::placeholder {
    color: #e2e8f0;
    opacity: 1;
  }
`;

export const ProductSearch = ({ value, onChange }) => {
  return (
    <SearchContainer>
      <SearchInput
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        value={value}
        onChange={onChange}
      />
    </SearchContainer>
  );
};
