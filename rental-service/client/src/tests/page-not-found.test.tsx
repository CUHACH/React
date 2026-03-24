import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoadingPage from "../components/loading-page/loading-page";
import PageNotFound from "../pages/page-not-found/page-not-found";

describe('LoadingPage', () => {
  it('отображает спиннер загрузки', () => {
    render(<LoadingPage />);
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });
});

describe('PageNotFound', () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <PageNotFound />
      </MemoryRouter>
    );

  it('отображает заголовок 404', () => {
    renderPage();
    expect(screen.getByText(/404\. Страница не найдена/i)).toBeInTheDocument();
  });

  it('ссылка на главную страницу присутствует', () => {
    renderPage();
    expect(screen.getByRole('link', { name: /главную страницу/i })).toBeInTheDocument();
  });

  it('ссылка ведет на "/"', () => {
    renderPage();
    const link = screen.getByRole('link', { name: /главную страницу/i });
    expect(link).toHaveAttribute('href', '/');
  });
});