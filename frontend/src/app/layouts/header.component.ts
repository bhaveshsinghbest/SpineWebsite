import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, afterRenderEffect, computed, inject, input, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import type { Site } from '../core/models';
import { IconComponent } from '../shared/icon.component';
import { type NavItem, mainNav } from './navigation';

/** How long a dropdown stays open after the mouse leaves it, so a slightly curved path to the menu does not close it. */
const CLOSE_DELAY_MS = 180;

@Component({
  selector: 'app-header',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '(window:keydown.escape)': 'onEscape()',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
  },
})
export class HeaderComponent {
  readonly site = input.required<Site>();
  private router = inject(Router);
  private doc = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);

  readonly nav = computed(() => mainNav(this.site()));
  readonly menus = computed(() => this.nav().filter((m) => m.href !== '/contact'));
  readonly contact = computed(() => this.nav().find((m) => m.href === '/contact')!);
  readonly path = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map(() => this.currentPath())),
    { initialValue: this.currentPath() },
  );
  readonly open = signal(false);
  readonly scrolled = signal(false);
  private openBtn = viewChild<ElementRef<HTMLButtonElement>>('openBtn');
  private closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private primaryNav = viewChild<ElementRef<HTMLElement>>('primaryNav');

  // ---- Desktop dropdowns: at most one open at a time ----
  /** Menus with more items than this are shown in two columns. */
  readonly twoColumnsAfter = 6;
  /** Rows of a two-column menu. */
  rows = (n: number) => Math.ceil(n / 2);
  /** The href of the top-level item whose dropdown is open. */
  readonly openMenu = signal<string | null>(null);
  /** Pointer type of the last press inside the menu bar ('mouse', 'touch' or 'pen'). */
  lastPointer = 'mouse';
  private closeTimer: ReturnType<typeof setTimeout> | undefined;
  /** A dropdown closed by choosing a link stays closed until the mouse leaves it (no reopening under the cursor). */
  private suppressed: string | null = null;

  constructor() {
    afterNextRender(() => {
      const win = this.doc.defaultView!;
      const onScroll = () => this.scrolled.set(win.scrollY > 8);
      onScroll();
      win.addEventListener('scroll', onScroll, { passive: true });
      // Close the drawer if the viewport grows past the desktop breakpoint.
      win.matchMedia('(min-width: 1280px)').addEventListener('change', (e) => e.matches && this.setOpen(false));
      // Touch: the first tap on an item with a dropdown opens it; a second tap follows the link. This runs in the
      // capture phase so the link's own navigation never starts on that first tap.
      const nav = this.primaryNav()?.nativeElement;
      const onClick = (e: MouseEvent) => {
        const link = (e.target as Element | null)?.closest<HTMLElement>('a[data-menu]');
        const href = link?.dataset['menu'];
        if (!href || e.detail === 0 || this.lastPointer !== 'touch' || this.openMenu() === href) return;
        e.preventDefault();
        e.stopPropagation();
        this.showMenu(href);
      };
      nav?.addEventListener('click', onClick, true);
      this.destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', onScroll);
        nav?.removeEventListener('click', onClick, true);
        clearTimeout(this.closeTimer);
      });
    });
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.setOpen(false);
      this.closeMenu();
    });
    // Keep an open dropdown inside the window (a wide menu near the right edge shifts left).
    afterRenderEffect(() => {
      const href = this.openMenu();
      if (href) this.fitPanel(href);
    });
  }

  private fitPanel(href: string) {
    const item = this.primaryNav()?.nativeElement.querySelector<HTMLElement>(`a[data-menu="${CSS.escape(href)}"]`)?.closest('.nav-item');
    const panel = item?.querySelector<HTMLElement>('.dropdown-panel');
    if (!panel) return;
    panel.style.setProperty('--dx', '0px');
    const r = panel.getBoundingClientRect();
    const right = this.doc.documentElement.clientWidth - 16;
    let dx = r.right > right ? right - r.right : 0;
    if (r.left + dx < 16) dx = 16 - r.left;
    if (dx) panel.style.setProperty('--dx', `${Math.round(dx)}px`);
  }

  private currentPath() {
    return this.router.url.split(/[?#]/)[0].replace(/\/$/, '') || '/';
  }

  isActive = (href: string) => (href === '/' ? this.path() === '/' : this.path() === href || this.path().startsWith(href + '/'));
  isCurrent = (href: string) => this.path() === href;

  setOpen(open: boolean) {
    if (open === this.open()) return;
    this.open.set(open);
    this.doc.body.style.overflow = open ? 'hidden' : '';
    queueMicrotask(() => (open ? this.closeBtn() : this.openBtn())?.nativeElement.focus());
  }

  backdropClick(e: MouseEvent) {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('a')) this.setOpen(false);
  }

  // ---- Dropdown behaviour ----
  private showMenu(href: string) {
    clearTimeout(this.closeTimer);
    this.openMenu.set(href);
  }

  closeMenu() {
    clearTimeout(this.closeTimer);
    this.openMenu.set(null);
  }

  /** Mouse over an item: open its dropdown at once (closing any other); items without one close the open dropdown. */
  menuEnter(m: NavItem, e: PointerEvent) {
    if (e.pointerType === 'touch') return;
    clearTimeout(this.closeTimer);
    if (!m.children) return this.openMenu.set(null);
    if (this.suppressed !== m.href) this.openMenu.set(m.href);
  }

  /** Mouse leaves the item and its dropdown: close after a short delay (cancelled if the mouse comes back). */
  menuLeave(m: NavItem, e: PointerEvent) {
    if (e.pointerType === 'touch') return;
    if (this.suppressed === m.href) this.suppressed = null;
    if (this.openMenu() !== m.href) return;
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => this.openMenu() === m.href && this.openMenu.set(null), CLOSE_DELAY_MS);
  }

  /** Keyboard: the dropdown closes when focus moves out of the item and its dropdown. */
  menuFocusOut(m: NavItem, e: FocusEvent) {
    const next = e.relatedTarget as Node | null;
    if (next && (e.currentTarget as HTMLElement).contains(next)) return;
    if (next && this.openMenu() === m.href) this.closeMenu();
  }

  /** Chevron button: toggles for keyboard and touch; a mouse click only ever opens (hover has usually opened it already). */
  toggleMenu(href: string, e: MouseEvent) {
    const byMouse = e.detail > 0 && this.lastPointer !== 'touch';
    if (this.openMenu() === href && !byMouse) return this.closeMenu();
    this.suppressed = null;
    this.showMenu(href);
  }

  /** A link in the bar or a dropdown was chosen: close the dropdown and keep it closed while the mouse is still over it. */
  linkClicked(menuHref: string) {
    if (this.lastPointer !== 'touch') this.suppressed = menuHref;
    this.closeMenu();
  }

  onEscape() {
    this.setOpen(false);
    const href = this.openMenu();
    if (!href) return;
    const nav = this.primaryNav()?.nativeElement;
    // Focus inside the closing dropdown goes back to its chevron button, so keyboard users are not left on a hidden link.
    const toggle = nav?.contains(this.doc.activeElement) ? nav.querySelector<HTMLButtonElement>('button[aria-expanded="true"]') : null;
    this.closeMenu();
    toggle?.focus();
  }

  /** A press anywhere outside the menu bar closes the open dropdown. */
  onDocumentPointerDown(e: PointerEvent) {
    if (!this.openMenu()) return;
    const nav = this.primaryNav()?.nativeElement;
    if (nav && !nav.contains(e.target as Node)) this.closeMenu();
  }
}
