import { fireEvent, screen } from '@testing-library/dom';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import { init } from '../src/main';
import { initContentBox } from '../src/contentBox';
import { LTState as state } from '../src/state'

const resetStore = () => {
    state.setLists({ list: [], deletedList: [] });
}

const mockList = [{ timestamp: 1234, value: 'text1'}];

describe('ContentBox', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="app"></div>`;
    init();
    initContentBox();
    resetStore();
  });
  it('no items in list', () => {
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(0);
  });
  it('items in list', () => {
    state.setLists({ list: mockList, deletedList: [] });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(1);
  })
  it('double click on list item - should be deleted', async() => {
    state.setLists({ list: mockList, deletedList: [] });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    // get the only li in the list
    const listItem = screen.queryAllByRole('listitem');
    // double click -> should be removed
    await userEvent.dblClick(listItem[0]);
    // check deleted list
    const listRemoved = state.getState().deletedList;
    expect(listRemoved).toHaveLength(1);
  })
  it('button add', () => {
    const button = screen.getByTitle(/add item/i);
    expect(button).toBeInTheDocument();
  });
  it('button delete', () => {
    const button = screen.getByTitle(/delete/i);
    expect(button).toBeInTheDocument();
  });
  it('add clickable', async() => {
    const button = screen.getByTitle(/add item/i);
    await userEvent.click(button);
  })
  it('add clickable - add item to list message shown', async() => {
    const form = screen.getByRole('form');
    expect(form).toHaveClass('hidden');
    const button = screen.getByTitle(/add item/i);
    await userEvent.click(button);
    expect(form).not.toHaveClass('hidden');
  })
  it('delete clickable', async() => {
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
  })
  it('delete clickable - not elements selected - error message shown', async() => {
    const errorMessage = screen.getByTestId('errorMsgMain');
    expect(errorMessage).toHaveClass('hidden');
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
    expect(errorMessage).not.toHaveClass('hidden');
    expect(screen.getByText(/Must select an item to delete it/i)).toBeInTheDocument();
  })
  it('delete clickable - elements selected - should be deleted', async() => {
    state.setLists({ list: mockList, deletedList: [] });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    // get the only li in the list
    const listItem = screen.queryAllByRole('listitem');
    await userEvent.click(listItem[0]);
    //click on delete, now is selected, we can press it
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
    //no message should be shown (was selected before)
    expect(screen.queryByText(/Must select an item to delete it/i)).not.toBeInTheDocument();
    //check state
    const listRemoved = state.getState().deletedList;
    expect(listRemoved).toHaveLength(1);
  })
  it('restore not clickable - no items to restore', async() => {
    const button = screen.getByTitle(/restore/i);
    expect(button).toBeDisabled();
  })
  it('restore clickable - items to restore', () => {
    state.setLists({ list: [], deletedList: mockList });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    const button = screen.getByTitle(/restore/i);
    expect(button).not.toBeDisabled();
  })
  it('restore item', async() => {
    //put elements to be restored
    state.setLists({ list: [], deletedList: mockList });
    fireEvent(document, new CustomEvent('listsChanged', {}));
    //if there is any element to be restored, button enabled
    const buttonBefore = screen.getByTitle(/restore/i);
    expect(buttonBefore).not.toBeDisabled();
    //press button
    await userEvent.click(buttonBefore);
    //state must have been changed
    const newList = state.getState().list;
    const newDeletedList = state.getState().deletedList;
    expect(newList).toHaveLength(1);
    expect(newDeletedList).toHaveLength(0);
    // and now button must be disabled
    const buttonAfter = screen.getByTitle(/restore/i);
    expect(buttonAfter).toBeDisabled();
  })
});