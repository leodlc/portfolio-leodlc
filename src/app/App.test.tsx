import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LANGUAGE_STORAGE_KEY, LanguageProvider } from '../i18n/LanguageProvider';
import { App } from './App';

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  );
}

describe('App', () => {
  it('renders in Spanish by default', () => {
    renderApp();

    expect(screen.getByRole('heading', { level: 1, name: 'Leonardo De La Cadena' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Experiencia' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es');
  });

  it('switches to English and back with the language button', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: 'Cambiar a inglés' }));

    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');

    await user.click(screen.getByRole('button', { name: 'Switch to Spanish' }));

    expect(screen.getByRole('heading', { level: 2, name: 'Experiencia' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es');
  });

  it('restores the language saved in a previous visit', () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
    renderApp();

    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
  });

  it('opens external links in a new tab safely', () => {
    renderApp();

    const githubLinks = screen.getAllByRole('link', { name: /github/i });
    for (const link of githubLinks) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
