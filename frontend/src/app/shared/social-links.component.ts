// Social media links as recognisable brand icons (inline SVG, so no icon font or extra request is needed).
// Only networks with a URL in Admin Panel → Website Settings → Company information are shown.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Company } from '../core/models';

export type SocialNetwork = 'linkedin' | 'x' | 'facebook' | 'instagram' | 'youtube';

/** 24 × 24 glyphs. `evenOdd` paths use holes (Instagram's lens, YouTube's play button). */
export const SOCIAL_ICONS: Record<SocialNetwork, { label: string; d: string; evenOdd?: boolean }> = {
  linkedin: {
    label: 'LinkedIn',
    d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z',
  },
  x: {
    label: 'X',
    d: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  facebook: {
    label: 'Facebook',
    d: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z',
  },
  instagram: {
    label: 'Instagram',
    evenOdd: true,
    d: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4H8Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z',
  },
  youtube: {
    label: 'YouTube',
    evenOdd: true,
    d: 'M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19C2 8.75 2 12 2 12s0 3.25.42 4.81a2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3Z',
  },
};

const ORDER: SocialNetwork[] = ['linkedin', 'x', 'facebook', 'instagram', 'youtube'];

/** A single brand glyph, e.g. the LinkedIn mark on a team profile. */
@Component({
  selector: 'app-social-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg viewBox="0 0 24 24" [attr.width]="size()" [attr.height]="size()" aria-hidden="true" focusable="false"><path fill="currentColor" [attr.d]="glyph().d" [attr.fill-rule]="glyph().evenOdd ? 'evenodd' : null" /></svg>`,
  styles: `:host { display: inline-flex; flex-shrink: 0; } svg { display: block; }`,
})
export class SocialIconComponent {
  readonly network = input.required<SocialNetwork>();
  readonly size = input(18);
  readonly glyph = computed(() => SOCIAL_ICONS[this.network()]);
}

@Component({
  selector: 'app-social-links',
  imports: [SocialIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (links().length) {
      <ul class="social d-flex flex-wrap" [class.on-dark]="tone() === 'dark'" [attr.aria-label]="company().name + ' on social media'">
        @for (s of links(); track s.network) {
          <li>
            <a class="social-btn" [attr.data-network]="s.network" [href]="s.href" target="_blank" rel="noopener noreferrer"
               [attr.aria-label]="company().name + ' on ' + s.label + ' (opens in a new tab)'" [attr.title]="s.label">
              <app-social-icon [network]="s.network" [size]="18" />
            </a>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host { display: block; }
    .social { gap: 0.625rem; }
    .social-btn {
      --brand: var(--c-navy);
      position: relative;
      isolation: isolate;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      overflow: hidden;
      border-radius: 999px;
      border: 1px solid var(--c-line-strong);
      background: #fff;
      color: var(--c-ink-2);
      transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1), color 200ms ease, border-color 200ms ease, box-shadow 220ms ease;
    }
    /* Brand colour fills the button from the centre on hover and keyboard focus. */
    .social-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--brand);
      transform: scale(0);
      transition: transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .social-btn app-social-icon { transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1); }
    .social-btn:hover, .social-btn:focus-visible {
      color: #fff;
      border-color: transparent;
      transform: translateY(-3px);
      box-shadow: 0 10px 20px -8px rgb(0 0 0 / 0.45);
    }
    .social-btn:hover::before, .social-btn:focus-visible::before { transform: scale(1); }
    .social-btn:hover app-social-icon, .social-btn:focus-visible app-social-icon { transform: scale(1.08); }
    .social-btn:active { transform: translateY(-1px); }
    .social-btn[data-network='linkedin'] { --brand: #0a66c2; }
    .social-btn[data-network='x'] { --brand: #000; }
    .social-btn[data-network='facebook'] { --brand: #1877f2; }
    .social-btn[data-network='instagram'] { --brand: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%); }
    .social-btn[data-network='youtube'] { --brand: #ff0000; }

    /* Navy backgrounds (footer). */
    .on-dark .social-btn { background: rgb(255 255 255 / 0.06); border-color: rgb(255 255 255 / 0.16); color: var(--c-periwinkle); }
    .on-dark .social-btn:hover, .on-dark .social-btn:focus-visible { color: #fff; border-color: transparent; }
    .on-dark .social-btn[data-network='x']:hover, .on-dark .social-btn[data-network='x']:focus-visible { box-shadow: 0 0 0 1px rgb(255 255 255 / 0.35), 0 10px 20px -8px rgb(0 0 0 / 0.45); }
    .on-dark .social-btn:focus-visible { outline-color: var(--c-amber-soft); }
  `,
})
export class SocialLinksComponent {
  readonly company = input.required<Company>();
  readonly tone = input<'light' | 'dark'>('light');
  readonly links = computed(() => {
    const social = (this.company().social ?? {}) as Partial<Record<SocialNetwork, string>>;
    return ORDER.filter((n) => !!social[n]).map((n) => ({ network: n, label: SOCIAL_ICONS[n].label, href: social[n]! }));
  });
}
