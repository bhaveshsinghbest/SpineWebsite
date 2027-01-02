// Team members: photo cards (About Us → Team and the homepage) that open an animated one-page profile.
// Everything shown comes from Admin Panel → Content → Team, so profiles change without code changes.
// Each card is a real link to the member's profile page: it works without JavaScript, for search engines and for
// Ctrl/⌘-click or middle-click (new tab); a plain click opens the profile card over the page instead.
import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, input, output, signal, viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { initials } from '../core/format';
import type { Leader } from '../core/models';
import { IconComponent } from './icon.component';
import { RevealGroupDirective } from './motion.directives';
import { SocialIconComponent } from './social-links.component';

export const teamProfileUrl = (l: Pick<Leader, 'slug'>) => `/about/team/${l.slug}/`;

/** Photo card with a frosted name plate (name and designation) over the lower edge of the portrait. */
@Component({
  selector: 'app-team-card',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="team-card" [href]="url()" (click)="onClick($event)" aria-haspopup="dialog">
      <div class="team-photo">
        @if (leader().photo) {
          <img [src]="leader().photo" alt="" width="480" height="600" [attr.loading]="eager() ? 'eager' : 'lazy'" decoding="async" />
        } @else {
          <span class="monogram font-serif" aria-hidden="true">{{ letters() }}</span>
        }
        <span class="open-hint" aria-hidden="true"><span icon="arrow_outward" [size]="18"></span></span>
      </div>
      <div class="nameplate">
        <h3 class="name">{{ leader().name }}</h3>
        <p class="role">{{ leader().role }}</p>
      </div>
    </a>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .team-card {
      position: relative;
      display: block;
      height: 100%;
      overflow: hidden;
      border-radius: 1rem;
      border: 1px solid rgb(15 23 42 / 0.08);
      background: linear-gradient(180deg, #eef2f7 0%, #e2e8f0 100%);
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.05);
      transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 350ms ease, border-color 350ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .team-card:hover, .team-card:focus-visible {
      transform: translateY(-4px);
      border-color: rgb(15 23 42 / 0.14);
      box-shadow: 0 22px 40px -22px rgb(10 25 47 / 0.45);
    }
    .team-card:active { transform: translateY(-1px) scale(0.99); }
    .team-card:focus-visible { outline: 2px solid var(--c-cobalt); outline-offset: 3px; }
    .team-photo { position: relative; aspect-ratio: 4 / 5; overflow: hidden; }
    .team-photo img { width: 100%; height: 100%; object-fit: cover; object-position: top center; transition: transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1); }
    .team-card:hover img, .team-card:focus-visible img { transform: scale(1.05); }
    .monogram {
      display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; padding-bottom: 18%;
      background: radial-gradient(120% 90% at 30% 10%, var(--c-navy-3) 0%, var(--c-navy) 70%);
      color: rgb(185 199 228 / 0.85); font-size: clamp(2.75rem, 7vw, 4.5rem); font-weight: 600; letter-spacing: 0.02em;
    }
    .open-hint {
      position: absolute; top: 0.625rem; right: 0.625rem;
      display: flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem;
      border-radius: 999px; background: rgb(255 255 255 / 0.9); color: var(--c-navy);
      box-shadow: 0 6px 14px -6px rgb(10 25 47 / 0.4);
      opacity: 0; transform: scale(0.6) rotate(-45deg);
      transition: opacity 250ms ease, transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .team-card:hover .open-hint, .team-card:focus-visible .open-hint { opacity: 1; transform: none; }
    .nameplate {
      position: absolute; left: 0.5rem; right: 0.5rem; bottom: 0.5rem;
      display: flex; flex-direction: column; align-items: center; gap: 0.125rem;
      padding: 0.625rem 0.75rem 0.6875rem;
      border-radius: 0.75rem;
      border: 1px solid rgb(255 255 255 / 0.75);
      background: rgb(255 255 255 / 0.88);
      -webkit-backdrop-filter: blur(10px) saturate(1.4);
      backdrop-filter: blur(10px) saturate(1.4);
      box-shadow: 0 8px 18px -10px rgb(10 25 47 / 0.45);
      text-align: center;
      transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 350ms ease;
    }
    .nameplate::after {
      content: ''; position: absolute; left: 50%; bottom: 0.3125rem; width: 2.5rem; height: 2px; margin-left: -1.25rem;
      border-radius: 2px; background: var(--c-amber); transform: scaleX(0); transition: transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .team-card:hover .nameplate, .team-card:focus-visible .nameplate { transform: translateY(-3px); background: #fff; }
    .team-card:hover .nameplate::after, .team-card:focus-visible .nameplate::after { transform: scaleX(1); }
    .name { font-size: 0.9375rem; font-weight: 600; line-height: 1.3; letter-spacing: -0.005em; color: var(--c-ink); }
    .role { font-size: 0.75rem; line-height: 1.35; color: var(--c-muted); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    @media (max-width: 479.98px) {
      .nameplate { left: 0.375rem; right: 0.375rem; bottom: 0.375rem; padding: 0.5rem 0.5rem 0.5625rem; border-radius: 0.625rem; }
      .name { font-size: 0.8125rem; }
      .role { font-size: 0.6875rem; }
      .open-hint { display: none; }
    }
  `,
})
export class TeamCardComponent {
  readonly leader = input.required<Leader>();
  readonly eager = input(false);
  /** A plain click: open the profile card (emits the card element, where the card grows from). */
  readonly open = output<HTMLElement>();
  readonly url = computed(() => teamProfileUrl(this.leader()));
  readonly letters = computed(() => initials(this.leader().name));

  onClick(e: MouseEvent) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // new tab / window: follow the link
    e.preventDefault();
    this.open.emit(e.currentTarget as HTMLElement);
  }
}

/**
 * The enlarged profile: a modal <dialog> with the photo, designation, one-page introduction, professional
 * background, areas of expertise and qualifications. It grows out of the card that was clicked and shrinks back
 * into it; ← and → (or the arrows) move between members; Esc, the close button or a click outside closes it.
 */
@Component({
  selector: 'app-team-profile-dialog',
  imports: [RouterLink, IconComponent, SocialIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="profile-dialog" aria-labelledby="team-profile-name" aria-describedby="team-profile-role"
            (cancel)="onCancel($event)" (close)="onClosed()" (pointerdown)="pressedOn = $event.target" (click)="onDialogClick($event)" (keydown)="onKeydown($event)">
      <!-- The close button and the arrows stay outside the profile (which is rebuilt for each member), so keyboard focus stays on them. -->
      <button type="button" class="close-btn" (click)="close()" aria-label="Close profile" autofocus><span icon="close" [size]="22"></span></button>
      @for (m of shown(); track m.slug) {
        <article class="profile" [attr.data-enter]="direction()">
          <div class="profile-media">
            @if (m.photo) {
              <img [src]="m.photo" [alt]="m.name + ', ' + m.role + ', Spine Advisory'" width="480" height="600" />
            } @else {
              <span class="monogram font-serif" aria-hidden="true">{{ letters(m) }}</span>
            }
            <span class="media-shade" aria-hidden="true"></span>
            @if (m.experience) {
              <p class="media-stat">
                <span class="stat-value font-serif">{{ m.experience }}</span>
                <span class="stat-label">of professional experience</span>
              </p>
            }
          </div>

          <div class="profile-body">
            <header class="profile-head">
              <p class="eyebrow text-cobalt" id="team-profile-role">{{ m.role }}</p>
              <h2 class="profile-name font-serif" id="team-profile-name">{{ m.name }}</h2>
              @if (m.credentials) { <p class="credentials">{{ m.credentials }}</p> }
            </header>

            @if (lead(m).length) {
              <section class="block">
                <h3 class="eyebrow block-title">{{ m.introduction?.length ? 'Introduction' : 'Profile' }}</h3>
                <div class="prose">@for (para of lead(m); track $index) { <p>{{ para }}</p> }</div>
              </section>
            }
            @if (m.introduction?.length && m.bio.length) {
              <section class="block">
                <h3 class="eyebrow block-title">Professional background</h3>
                <div class="prose">@for (para of m.bio; track $index) { <p>{{ para }}</p> }</div>
              </section>
            }
            @if (m.focus.length || m.qualifications?.length) {
              <div class="block block-split">
                @if (m.focus.length) {
                  <section>
                    <h3 class="eyebrow block-title">Areas of expertise</h3>
                    <ul class="chips">@for (f of m.focus; track f) { <li>{{ f }}</li> }</ul>
                  </section>
                }
                @if (m.qualifications?.length) {
                  <section>
                    <h3 class="eyebrow block-title">Qualifications</h3>
                    <ul class="quals">
                      @for (q of m.qualifications; track q) { <li><span icon="school" [size]="18"></span>{{ q }}</li> }
                    </ul>
                  </section>
                }
              </div>
            }

            <div class="profile-actions">
              <a routerLink="/contact" class="btn btn-primary"><span icon="event_available" [size]="18"></span> Request a meeting</a>
              <a [routerLink]="profileUrl(m)" class="btn btn-outline">Full profile <span icon="arrow_forward" [size]="16"></span></a>
              @if (m.linkedin) {
                <a [href]="m.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-linkedin" [attr.aria-label]="m.name + ' on LinkedIn (opens in a new tab)'">
                  <app-social-icon network="linkedin" [size]="16" /> LinkedIn
                </a>
              }
            </div>
          </div>
        </article>
      }

      @if (leaders().length > 1) {
        <div class="profile-nav">
          <button type="button" class="nav-btn" (click)="go(-1)" aria-label="Previous team member"><span icon="chevron_left" [size]="22"></span></button>
          <span class="nav-count" aria-hidden="true">{{ (index() ?? 0) + 1 }} / {{ leaders().length }}</span>
          <button type="button" class="nav-btn" (click)="go(1)" aria-label="Next team member"><span icon="chevron_right" [size]="22"></span></button>
        </div>
      }
      <p class="visually-hidden" aria-live="polite">@if (current(); as c) { Profile {{ (index() ?? 0) + 1 }} of {{ leaders().length }}: {{ c.name }}, {{ c.role }} }</p>
    </dialog>
  `,
  styles: `
    :host { display: contents; }
    .profile-dialog {
      --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
      padding: 0;
      border: 0;
      margin: auto;
      width: min(64rem, calc(100vw - 2rem));
      max-width: none;
      height: min(42rem, calc(100dvh - 2rem));
      max-height: none;
      overflow: hidden;
      border-radius: 1.25rem;
      background: #fff;
      color: var(--c-ink);
      box-shadow: 0 40px 90px -25px rgb(10 25 47 / 0.55), 0 0 0 1px rgb(10 25 47 / 0.06);
      transform-origin: var(--ox, 50%) var(--oy, 50%);
    }
    .profile-dialog[open] { animation: profile-in 520ms var(--ease-out); }
    .profile-dialog.closing { animation: profile-out 260ms cubic-bezier(0.5, 0, 0.75, 0) forwards; pointer-events: none; }
    .profile-dialog::backdrop { background: rgb(10 25 47 / 0.6); backdrop-filter: blur(6px); }
    .profile-dialog[open]::backdrop { animation: backdrop-in 320ms ease; }
    .profile-dialog.closing::backdrop { animation: backdrop-out 260ms ease forwards; }
    @keyframes profile-in { from { opacity: 0; transform: scale(0.32); } 35% { opacity: 1; } to { opacity: 1; transform: none; } }
    @keyframes profile-out { to { opacity: 0; transform: scale(0.32); } }
    @keyframes backdrop-in { from { opacity: 0; } }
    @keyframes backdrop-out { to { opacity: 0; } }

    .profile { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); height: 100%; }
    .profile-media { position: relative; overflow: hidden; background: var(--c-navy); }
    .profile-media img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }
    .monogram {
      display: flex; align-items: center; justify-content: center; width: 100%; height: 100%;
      background: radial-gradient(120% 90% at 30% 10%, var(--c-navy-3) 0%, var(--c-navy) 70%);
      color: rgb(185 199 228 / 0.85); font-size: 6rem; font-weight: 600;
    }
    .media-shade { position: absolute; inset: auto 0 0; height: 55%; background: linear-gradient(to top, rgb(10 25 47 / 0.92) 0%, rgb(10 25 47 / 0.55) 45%, transparent 100%); pointer-events: none; }
    .media-stat { position: absolute; left: 1.75rem; right: 1.75rem; bottom: 5.25rem; color: #fff; }
    .stat-value { display: block; font-size: 2.75rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; color: var(--c-amber-soft); }
    .stat-label { display: block; margin-top: 0.375rem; font-size: 0.8125rem; color: rgb(255 255 255 / 0.85); }

    .profile-body { overflow-y: auto; overscroll-behavior: contain; padding: 3rem 3rem 2.5rem; }
    .profile-head { padding-right: 2.5rem; }
    .profile-name { margin-top: 0.5rem; font-size: 2.5rem; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: var(--c-ink); }
    .credentials { margin-top: 0.75rem; font-size: 0.9375rem; line-height: 1.5; color: var(--c-muted); }
    .block { margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--c-line); }
    .block-title { margin-bottom: 0.75rem; color: var(--c-ink); }
    .prose p { font-size: 1rem; line-height: 1.7; color: var(--c-ink-2); }
    .prose p + p { margin-top: 0.875rem; }
    .block-split { display: grid; gap: 1.75rem; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }
    .chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .chips li { padding: 0.375rem 0.75rem; border-radius: 999px; border: 1px solid #dbe3f1; background: #f3f6fc; font-size: 0.8125rem; font-weight: 500; color: var(--c-cobalt); }
    .quals li { display: flex; align-items: flex-start; gap: 0.625rem; font-size: 0.9375rem; line-height: 1.45; color: var(--c-ink-2); }
    .quals li + li { margin-top: 0.5rem; }
    .quals [icon] { color: var(--c-amber); }
    .profile-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2.25rem; }

    .close-btn {
      position: absolute; top: 1rem; right: 1rem; z-index: 2;
      display: flex; align-items: center; justify-content: center; width: 2.75rem; height: 2.75rem;
      border-radius: 999px; background: var(--c-mist); color: var(--c-navy);
      transition: background-color 200ms ease, transform 300ms var(--ease-out);
    }
    .close-btn:hover { background: var(--c-line); transform: rotate(90deg); }
    .profile-nav {
      position: absolute; z-index: 2; bottom: 1.25rem; left: 20.83%; transform: translateX(-50%);
      display: flex; align-items: center; gap: 0.25rem; padding: 0.25rem;
      border-radius: 999px; border: 1px solid rgb(255 255 255 / 0.2);
      background: rgb(10 25 47 / 0.55); backdrop-filter: blur(10px); color: #fff;
    }
    .nav-btn { display: flex; align-items: center; justify-content: center; width: 2.5rem; height: 2.5rem; border-radius: 999px; color: #fff; transition: background-color 200ms ease; }
    .nav-btn:hover { background: rgb(255 255 255 / 0.16); }
    .nav-btn:focus-visible, .close-btn:focus-visible { outline: 2px solid var(--c-amber-soft); outline-offset: 2px; }
    .nav-count { min-width: 3.5rem; text-align: center; font-size: 0.8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }

    /* Content entrance: fades up on open; slides in from the side when moving between members. */
    .profile-media > img, .profile-media > .monogram { animation: media-in 700ms var(--ease-out) both; }
    .media-stat { animation: rise 600ms var(--ease-out) 260ms both; }
    .profile-body > * { animation: rise 560ms var(--ease-out) both; animation-delay: 140ms; }
    .profile-body > :nth-child(2) { animation-delay: 200ms; }
    .profile-body > :nth-child(3) { animation-delay: 260ms; }
    .profile-body > :nth-child(n + 4) { animation-delay: 320ms; }
    .profile[data-enter='-1'] { --dir: -1; }
    .profile:not([data-enter='0']) .profile-body > * { animation: slide 420ms var(--ease-out) both; }
    .profile:not([data-enter='0']) .profile-media > * { animation: fade 420ms ease both; }
    @keyframes rise { from { opacity: 0; transform: translateY(14px); } }
    @keyframes media-in { from { opacity: 0; transform: scale(1.08); } }
    @keyframes slide { from { opacity: 0; transform: translateX(calc(var(--dir, 1) * 28px)); } }
    @keyframes fade { from { opacity: 0; } }

    /* Tablets: a narrower photo column. Phones: a full-screen sheet with the photo on top. */
    @media (max-width: 1023.98px) {
      .profile-body { padding: 2.5rem 2rem 2rem; }
      .profile-name { font-size: 2.125rem; }
    }
    @media (max-width: 767.98px) {
      .profile-dialog { width: 100vw; height: 100dvh; border-radius: 0; transform-origin: 50% 100%; }
      .profile-dialog[open] { animation: sheet-in 460ms var(--ease-out); }
      .profile-dialog.closing { animation: sheet-out 260ms cubic-bezier(0.5, 0, 0.75, 0) forwards; }
      .profile { display: block; height: 100%; overflow-y: auto; overscroll-behavior: contain; }
      .profile-media { height: min(58vh, 30rem); }
      .media-stat { bottom: 1.5rem; left: 1.25rem; }
      .stat-value { font-size: 2.25rem; }
      .profile-body { overflow: visible; padding: 1.75rem 1.25rem 6.5rem; }
      .profile-head { padding-right: 0; }
      .profile-name { font-size: 2rem; }
      .close-btn { top: 0.75rem; right: 0.75rem; background: rgb(255 255 255 / 0.92); box-shadow: 0 6px 16px -6px rgb(10 25 47 / 0.45); }
      .profile-nav { position: fixed; left: 50%; bottom: max(1rem, env(safe-area-inset-bottom)); background: rgb(10 25 47 / 0.78); box-shadow: 0 12px 28px -10px rgb(10 25 47 / 0.6); }
      .profile-actions .btn { flex: 1 1 auto; }
    }
    @keyframes sheet-in { from { opacity: 0; transform: translateY(12%); } to { opacity: 1; transform: none; } }
    @keyframes sheet-out { to { opacity: 0; transform: translateY(12%); } }
  `,
})
export class TeamProfileDialogComponent {
  readonly leaders = input.required<Leader[]>();
  /** Finds the card of member i (the profile shrinks back into it, and focus returns to it). */
  readonly cardAt = input<(i: number) => HTMLElement | null>();

  readonly index = signal<number | null>(null);
  readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : (this.leaders()[i] ?? null);
  });
  /** A one-item list keyed by slug, so the profile is rebuilt (and its entrance animation replays) per member. */
  readonly shown = computed(() => (this.current() ? [this.current()!] : []));
  /** 0 on open, 1 / -1 after moving to the next / previous member. */
  readonly direction = signal<0 | 1 | -1>(0);
  pressedOn: EventTarget | null = null;

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly doc = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private origin: HTMLElement | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | undefined;

  readonly profileUrl = teamProfileUrl;
  letters = (m: Leader) => initials(m.name);
  /** The introduction, or the biography when no introduction has been written. */
  lead = (m: Leader) => (m.introduction?.length ? m.introduction : m.bio);

  constructor() {
    // Following a link in the profile (e.g. "Request a meeting") closes it at once.
    inject(Router).events.pipe(filter((e) => e instanceof NavigationStart), takeUntilDestroyed()).subscribe(() => this.finish(false));
    inject(DestroyRef).onDestroy(() => { clearTimeout(this.closeTimer); this.lockScroll(false); });
  }

  open(i: number, origin?: HTMLElement | null) {
    const el = this.dialog().nativeElement;
    clearTimeout(this.closeTimer);
    el.classList.remove('closing');
    this.origin = origin ?? null;
    this.direction.set(0);
    this.index.set(i);
    afterNextRender(() => {
      if (!el.open) {
        this.lockScroll(true);
        el.showModal();
      }
      this.growFrom(origin ?? null);
    }, { injector: this.injector });
  }

  /** Moves to the previous (-1) or next (1) member, wrapping around. */
  go(delta: 1 | -1) {
    const n = this.leaders().length;
    const i = this.index();
    if (i === null || n < 2) return;
    this.direction.set(delta);
    const next = (i + delta + n) % n;
    this.index.set(next);
    this.origin = this.cardAt()?.(next) ?? this.origin;
  }

  close() {
    const el = this.dialog().nativeElement;
    if (!el.open || el.classList.contains('closing')) return;
    this.growFrom(this.origin); // shrink back into the card of the member shown
    el.classList.add('closing');
    const done = (e?: AnimationEvent) => {
      if (e && e.target !== el) return;
      el.removeEventListener('animationend', done);
      this.finish(true);
    };
    el.addEventListener('animationend', done);
    this.closeTimer = setTimeout(done, 400); // in case the animation does not run (reduced motion, hidden tab)
  }

  onCancel(e: Event) {
    e.preventDefault(); // Esc: animate the close instead of the browser's instant one
    this.close();
  }

  /** A click on the backdrop (outside the profile) closes it; a text selection dragged outside does not. */
  onDialogClick(e: MouseEvent) {
    const el = this.dialog().nativeElement;
    if (e.target === el && this.pressedOn === el) this.close();
  }

  onKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') { e.preventDefault(); this.go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(-1); }
  }

  /** The dialog was closed by the browser (e.g. a second Esc); tidy up. Our own closes have already tidied up. */
  onClosed() { this.finish(true); }

  private finish(restoreFocus: boolean) {
    clearTimeout(this.closeTimer);
    const el = this.dialog().nativeElement;
    el.classList.remove('closing');
    if (el.open) el.close();
    if (this.index() === null) return;
    this.lockScroll(false);
    this.index.set(null);
    if (restoreFocus) this.origin?.focus();
  }

  /** Sets the transform origin to the centre of `card`, so the profile grows from (and shrinks into) it. */
  private growFrom(card: HTMLElement | null) {
    const el = this.dialog().nativeElement;
    if (!card) {
      el.style.removeProperty('--ox');
      el.style.removeProperty('--oy');
      return;
    }
    // offsetLeft / offsetTop ignore the running scale animation (getBoundingClientRect would not).
    const c = card.getBoundingClientRect();
    el.style.setProperty('--ox', `${Math.round(c.left + c.width / 2 - el.offsetLeft)}px`);
    el.style.setProperty('--oy', `${Math.round(c.top + c.height / 2 - el.offsetTop)}px`);
  }

  /** No page scrolling behind the open profile; the scrollbar's space is kept so the page does not shift. */
  private lockScroll(lock: boolean) {
    const style = this.doc.documentElement.style;
    if (lock) {
      style.setProperty('overflow', 'hidden');
      style.setProperty('scrollbar-gutter', 'stable');
    } else {
      style.removeProperty('overflow');
      style.removeProperty('scrollbar-gutter');
    }
  }
}

/** Grid of team cards plus the profile card they open. */
@Component({
  selector: 'app-team-grid',
  imports: [TeamCardComponent, TeamProfileDialogComponent, RevealGroupDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul #grid class="team-grid" [class.full]="fullWidth()" revealGroup>
      @for (l of leaders(); track l.slug; let i = $index) {
        <li><app-team-card [leader]="l" [eager]="i < eagerCount()" (open)="profile.open(i, $event)" /></li>
      }
    </ul>
    <app-team-profile-dialog #profile [leaders]="leaders()" [cardAt]="cardAt" />
  `,
  styles: `
    :host { display: block; }
    .team-grid { display: grid; gap: 0.875rem; grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 68rem; margin-inline: auto; }
    .team-grid.full { max-width: none; }
    @media (min-width: 768px) { .team-grid { gap: 1.25rem; grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (min-width: 1024px) { .team-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  `,
})
export class TeamGridComponent {
  readonly leaders = input.required<Leader[]>();
  /** Photos loaded eagerly (the first row, when the grid is near the top of the page). */
  readonly eagerCount = input(0);
  /** Span the full content width (homepage) instead of the narrower centred grid. */
  readonly fullWidth = input(false);
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');
  readonly cardAt = (i: number) => this.grid().nativeElement.querySelectorAll<HTMLElement>('.team-card').item(i) ?? null;
}
