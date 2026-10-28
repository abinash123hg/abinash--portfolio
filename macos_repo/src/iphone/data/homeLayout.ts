import { AppId } from '../types';

// Free-form Home Screen layout. Icons sit on an explicit 4×6 cell grid, so a
// page can have gaps exactly like iOS — nothing is auto-packed.

export type HomeSlotKind = 'app' | 'folder';

export interface HomeSlot {
  id: string;
  kind: HomeSlotKind;
  /** AppId for apps, folder id for folders. */
  target: string;
  page: number;
  col: number;
  row: number;
}

export const HOME_COLS = 4;
export const HOME_ROWS = 6;
export const HOME_PAGES = 3;

const place = (appId: AppId, page: number, index: number): HomeSlot => ({
  id: `slot-${appId}`,
  kind: 'app',
  target: appId,
  page,
  col: index % HOME_COLS,
  row: Math.floor(index / HOME_COLS)
});

const PAGE_APPS: AppId[][] = [
  ['recruiter', 'projects', 'resume', 'chatbot', 'about', 'skills', 'experience', 'certifications', 'education', 'contact', 'messages'],
  ['safari', 'mail', 'notes', 'calendar', 'analytics', 'finder', 'camera', 'utility', 'systeminfo', 'settings'],
  ['photos', 'gallery', 'music', 'videos', 'games', 'favorites', 'trash']
];

export const DEFAULT_HOME_LAYOUT: HomeSlot[] = [
  ...PAGE_APPS[0].map((id, i) => place(id, 0, i)),
  ...PAGE_APPS[1].map((id, i) => place(id, 1, i)),
  ...PAGE_APPS[2].map((id, i) => place(id, 2, i)),
  { id: 'slot-folder-devtools', kind: 'folder', target: 'folder-devtools', page: 1, col: 2, row: 2 },
  { id: 'slot-folder-media', kind: 'folder', target: 'folder-media', page: 2, col: 3, row: 1 },
  // iOS system apps join page two on a fresh install; existing saved layouts
  // keep whatever the user arranged (the App Library lists them regardless).
  { id: 'slot-clock', kind: 'app', target: 'clock', page: 1, col: 3, row: 2 },
  { id: 'slot-phone', kind: 'app', target: 'phone', page: 1, col: 0, row: 3 },
  { id: 'slot-weather', kind: 'app', target: 'weather', page: 1, col: 1, row: 3 },
  { id: 'slot-calculator', kind: 'app', target: 'calculator', page: 1, col: 2, row: 3 },
  { id: 'slot-maps', kind: 'app', target: 'maps', page: 1, col: 3, row: 3 },
  { id: 'slot-wallet', kind: 'app', target: 'wallet', page: 1, col: 0, row: 4 }
];

/** First free cell scanning row by row; -1 when the page is full. */
export const findFreeCell = (layout: HomeSlot[], page: number) => {
  const taken = new Set(
    layout.filter((slot) => slot.page === page).map((slot) => `${slot.col},${slot.row}`)
  );
  for (let row = 0; row < HOME_ROWS; row += 1) {
    for (let col = 0; col < HOME_COLS; col += 1) {
      if (!taken.has(`${col},${row}`)) return { col, row };
    }
  }
  return null;
};

export const slotAt = (layout: HomeSlot[], page: number, col: number, row: number) =>
  layout.find((slot) => slot.page === page && slot.col === col && slot.row === row) || null;
