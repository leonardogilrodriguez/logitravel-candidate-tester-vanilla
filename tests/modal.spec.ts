import { within, screen, fireEvent } from '@testing-library/dom';
import { describe, it, expect, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import { init } from '../src/main';
import { initModal } from '../src/modal';
import { LTState as state } from '../src/state'
import { initContentBox } from '../src/contentBox';

const resetStore = () => {
    state.setLists({ list: [], deletedList: [] });
}

const mockList = [{ timestamp: 1234, value: 'text1'}];

describe('Modal', () => {
  beforeEach(async() => {
    document.body.innerHTML = `<div id="app"></div>`;
    init();
    initContentBox();
    initModal();
    resetStore();
    const btnAdd = screen.getByTitle(/add item/i);
    await userEvent.click(btnAdd);
  });
  it('header', () => {
    expect(screen.getByText(/add item to list/i)).toBeInTheDocument();
  })
  it('input', () => {
    const input = screen.getAllByRole('textbox');
    expect(input).toHaveLength(1);
  })
  it('input - right placeholder', async() => {
    const input = await screen.getByPlaceholderText(/type the text here/i);
    expect(input).toBeInTheDocument();
  })
  it('buttons - must be two', () => {
    const form = screen.getByRole('form');
    const buttons = within(form).getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeEnabled();
    expect(buttons[1]).toBeEnabled();
  })
  it('cancel - is clickable and changes store', async() => {
    const form = screen.getByRole('form');
    expect(form).not.toHaveClass('hidden');
    const btnCancel = screen.getByTitle(/cancel/i);
    await userEvent.click(btnCancel);
    expect(form).toHaveClass('hidden');
  })
  it('add - empty string', async() => {
    const button = screen.getByTitle(/add text/i);
    await userEvent.click(button);
    expect(screen.getByText(/empty value/i)).toBeInTheDocument();
  })
  it('add - string - repeated', async() => {
    state.setLists({ list: mockList, deletedList: [] });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    const button = screen.getByTitle(/add text/i);
    const input = await screen.getByPlaceholderText(/type the text here/i);
    await userEvent.type(input, 'text1')
    await userEvent.click(button);
    //should show a message - Already recorded value
    expect(screen.getByText(/Already recorded value/i)).toBeInTheDocument();
  })
  it('add - string - not repeated', async() => {
    const button = screen.getByTitle(/add text/i);
    const input = await screen.getByPlaceholderText(/type the text here/i);
    await userEvent.type(input, 'text1')
    await userEvent.click(button);
    //check states
    const list = state.getState().list;
    expect(list).toHaveLength(1);
    
    //hide modal
    const form = screen.getByRole('form');
    expect(form).toHaveClass('hidden');
  })
})