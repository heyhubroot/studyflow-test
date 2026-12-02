import { defineTheme } from '@astryxdesign/core/theme'

const v = (name) => `var(--color-${name})`

// Astryx supplies behaviour and accessibility; tokens.css supplies every value it draws with.
export const studyflowTheme = defineTheme({
  name: 'studyflow',
  tokens: {
    '--font-family-body': 'var(--font-body)',
    '--font-family-heading': 'var(--font-body)',
    '--color-accent': v('biro'),
    '--color-accent-muted': v('biro-wash'),
    '--color-on-accent': v('on-biro'),
    '--color-text-accent': v('biro'),
    '--color-text-primary': v('ink'),
    '--color-text-secondary': v('muted'),
    '--color-icon-primary': v('ink'),
    '--color-icon-secondary': v('muted'),
    '--color-neutral': v('paper-3'),
    '--color-background-body': v('paper'),
    '--color-background-surface': v('paper'),
    '--color-background-card': v('paper'),
    '--color-background-popover': v('paper'),
    '--color-background-muted': v('paper-2'),
    '--color-border': v('rule'),
    '--color-border-emphasized': v('line'),
    '--color-skeleton': v('paper-3'),
    '--color-track': v('paper-3'),
    '--color-success': v('right'),
    '--color-error': v('wrong'),
    '--color-text-error': v('wrong'),
    '--radius-element': 'var(--radius-control)',
    '--radius-container': 'var(--radius-card)',
    '--radius-inner': '2px',
    '--size-element-sm': '34px',
    '--size-element-md': '40px',
    '--size-element-lg': '48px',
    '--font-size-base': '1rem',
  },
  components: {
    button: { 'size:md': { paddingInline: '16px' }, 'size:lg': { paddingInline: '22px' } },
  },
})
