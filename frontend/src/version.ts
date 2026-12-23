export interface ChangeItem {
  description: string;
  type: 'feature' | 'fix' | 'note' | 'beta';
}

export interface Change {
  name: string;
  changes: ChangeItem[];
}

export const CHANGES: Change[] = [
  {
    name: '0.17.1',
    changes: [
      { description: 'Fix the display of the ranking', type: 'fix' },
    ],
  },
  {
    name: '0.17.0',
    changes: [
      { description: 'Submissions with the same average rating now get the same ranking', type: 'feature' },
      { description: 'The selected file of an unsubmitted submission can now be changed', type: 'feature' },
      { description: 'Added the "Motto history", a view to display and search in all previous party names', type: 'feature' },
    ],
  },
  {
    name: '0.16.0',
    changes: [
      { description: 'Own submissions are editable', type: 'feature' },
      { description: 'Form UI changes', type: 'note' },
    ],
  },
  {
    name: '0.15.1',
    changes: [{ description: 'Fixed initial image display in gallery', type: 'fix' }],
  },
  {
    name: '0.15.0',
    changes: [
      { description: 'Added gallery to party view', type: 'feature' },
      { description: 'Use more space for photo display in running party', type: 'note' },
      { description: 'Fixed party overview on homepage for Firefox', type: 'fix' },
    ],
  },
  {
    name: '0.14.2',
    changes: [
      { description: 'More dependency updates', type: 'note' },
      { description: 'New changelog ui', type: 'note' },
      { description: 'New emojis on start screen', type: 'note' },
      { description: 'Fixed theme switcher', type: 'fix' },
    ],
  },
  {
    name: '0.14.1',
    changes: [{ description: 'Dependency Updates. Vite 8, Go 1.26', type: 'note' }],
  },
  {
    name: '0.14.0',
    changes: [
      { description: 'Dependency Updates. Vite 6, React 19. Go 1.23', type: 'note' },
      { description: 'Added sound effects', type: 'feature' },
    ],
  },
  {
    name: '0.13.1',
    changes: [{ description: 'Dependency Updates. Vite 5, React Query 5. Go 1.23', type: 'note' }],
  },
  {
    name: '0.13.0',
    changes: [{ description: 'Configurable max file upload size (default: 5MB)', type: 'feature' }],
  },
  {
    name: '0.12.0',
    changes: [{ description: 'Homepage UI shows more relevant informations', type: 'feature' }],
  },
  {
    name: '0.11.1',
    changes: [
      { description: 'Even more dependency upadtes. go 1.20', type: 'note' },
      { description: 'Dependency upadtes. Vite 4.0', type: 'note' },
    ],
  },
  {
    name: '0.11.0',
    changes: [{ description: 'Configurable max thumbnail width and height', type: 'feature' }],
  },
  {
    name: '0.10.0',
    changes: [{ description: 'Preload images', type: 'feature' }],
  },
  {
    name: '0.9.1',
    changes: [{ description: 'Prevent Emoji Picker from loosing focus on state change', type: 'fix' }],
  },
  {
    name: '0.9.0',
    changes: [
      { description: 'Replace CreateReactApp with Vite', type: 'note' },
      { description: 'Simplify build setup', type: 'note' },
      { description: 'Landing page pagination', type: 'feature' },
      { description: 'Lazy loading for routes', type: 'feature' },
    ],
  },
  {
    name: '0.8.0',
    changes: [
      { description: 'Landing Page UI overhaul', type: 'feature' },
      { description: 'Themes! Introduing dark mode!', type: 'feature' },
    ],
  },
  {
    name: '0.7.2',
    changes: [{ description: 'Even more dependency updates. (go v1.19)', type: 'note' }],
  },
  {
    name: '0.7.1',
    changes: [{ description: 'Dependency update to fix server TypeScript type workaround', type: 'note' }],
  },
  {
    name: '0.7.0',
    changes: [
      { description: 'Dependency updates', type: 'note' },
      { description: 'Access higher resolution image of own submission via link', type: 'feature' },
    ],
  },
  {
    name: '0.6.1',
    changes: [{ description: 'Cleanup navigation', type: 'note' }],
  },
  {
    name: '0.6.0',
    changes: [
      { description: 'ImgProxy support for automatic server side image compression', type: 'feature' },
      { description: 'New navigation color', type: 'feature' },
    ],
  },
  {
    name: '0.5.1',
    changes: [{ description: 'Sign in with email', type: 'fix' }],
  },
  {
    name: '0.5.0',
    changes: [
      { description: 'Dependency updates', type: 'note' },
      { description: 'Fix party reactions limit', type: 'fix' },
      { description: 'Add custom emoji picker', type: 'feature' },
    ],
  },
  {
    name: '0.4.0',
    changes: [
      { description: 'Party reactions!', type: 'feature' },
      { description: 'Show the party name on party start page.', type: 'feature' },
      { description: 'Elect new moderator: users should be sorted by name.', type: 'fix' },
      { description: 'Party archive: sort parties by date.', type: 'fix' },
    ],
  },
  {
    name: '0.3.0',
    changes: [{ description: 'The party moderator is now able to elect a new moderator.', type: 'feature' }],
  },
  {
    name: '0.2.2',
    changes: [
      { description: 'Session was not up to date after sign in.', type: 'fix' },
      {
        description: 'Intensive logging if multiple parties are present.',
        type: 'fix',
      },
    ],
  },
  {
    name: '0.2.1',
    changes: [{ description: 'Changelog flickers on browser focus.', type: 'fix' }],
  },
  {
    name: '0.2.0',
    changes: [
      { description: 'Archive is on its own page.', type: 'feature' },
      {
        description: 'Submissions are rated based on their avg. score (not their total score).',
        type: 'feature',
      },
      {
        description: 'New changelog 🗒 page.',
        type: 'feature',
      },
    ],
  },
  {
    name: '0.1.0',
    changes: [
      { description: 'Initial non-alpha release.', type: 'note' },
      { description: 'Foto Challenge.', type: 'feature' },
    ],
  },
];

export const VERSION = CHANGES[0].name;
