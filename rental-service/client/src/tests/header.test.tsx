import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import Header from '../components/header/header';
import { renderWithProviders } from './render-with-providers';
import { AuthorizationStatus} from '../const';
import { makeFakeOffer } from './mocks';

// Мокаем getUserEmail, чтобы email появлялся в Header
vi.mock('../services/token', () => ({
  getUserEmail: vi.fn(() => 'test@example.com'),
}));

const fakeUserInfo = {
  id: 'user-1',
  email: 'test@example.com',
  name: 'Test User',
  avatarUrl: 'https://example.com/avatar.jpg',
  isPro: false,
  token: 'fake-token',
};

describe('Header — неавторизованный пользователь', () => {
  it('отображает ссылку Sign in', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText(/sign in/i)).toBeInTheDocument();
  });

  it('не отображает Sign out', () => {
    renderWithProviders(<Header />);
    expect(screen.queryByText(/sign out/i)).not.toBeInTheDocument();
  });
});

describe('Header — авторизованный пользователь', () => {
  it('показывает email пользователя и кнопку Sign out', () => {
    renderWithProviders(<Header />, {
      storeOverrides: {
        authorizationStatus: AuthorizationStatus.Auth,
        offers: [],
      },
    });

    expect(screen.getByText(fakeUserInfo.email)).toBeInTheDocument();
    expect(screen.getByText(/sign out/i)).toBeInTheDocument();
    expect(screen.queryByText(/sign in/i)).not.toBeInTheDocument();
  });

  it('показывает количество избранных', () => {
    const offers = [
      { ...makeFakeOffer(), isFavorite: true },
      { ...makeFakeOffer(), isFavorite: false },
      { ...makeFakeOffer(), isFavorite: true },
    ];

    renderWithProviders(<Header />, {
      storeOverrides: {
        authorizationStatus: AuthorizationStatus.Auth,
        offers,
      },
    });

    // Должно отобразиться число "2", потому что два элемента в избранных
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});

describe('Header — Unknown', () => {
  it('отображает ссылку Sign in', () => {
    renderWithProviders(<Header />, {
      storeOverrides: {
        authorizationStatus: AuthorizationStatus.Unknown,
      },
    });

    expect(screen.getByText(/sign in/i)).toBeInTheDocument();
    expect(screen.queryByText(/sign out/i)).not.toBeInTheDocument();
  });
});