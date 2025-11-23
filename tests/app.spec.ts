import { screen } from '@testing-library/dom';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import { init } from '../src/main';

describe('App', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="app"></div>`;
  });
  it('show title', () => {
    init();
    expect(screen.getByText(/this is a technical proof/i)).toBeInTheDocument()
  });
  it('number of buttons', () => {
    init();
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(5);
  });
});