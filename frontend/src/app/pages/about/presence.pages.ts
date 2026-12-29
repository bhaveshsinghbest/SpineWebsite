// About Us → Government Empanelments and National Footprint (content from the company profile, edited in
// Admin Panel → Website Content Management → Government empanelments / National footprint).
import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { joinAnd } from '../../core/format';
import type { Faq, FootprintLocation, Site } from '../../core/models';
import { breadcrumbs, faqPage } from '../../core/schema';
import { aboutLinks } from '../../layouts/navigation';
import { IconComponent } from '../../shared/icon.component';
import { MOTION } from '../../shared/motion.directives';
import { PageBase, PageFallbackComponent } from '../../shared/page-base';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { SectionHeaderComponent } from '../../shared/section-header.component';
import { CtaBandComponent, FaqSectionComponent, SubNavComponent } from '../../shared/sections';

const SHARED = [RouterLink, IconComponent, PageHeroComponent, SubNavComponent, SectionHeaderComponent, CtaBandComponent, FaqSectionComponent, PageFallbackComponent, ...MOTION];
const about = { name: 'About Us', href: '/about/' };

// ---------- Government Empanelments ----------
function empanelmentFaqs(site: Site): Faq[] {
  const list = site.empanelments;
  return [
    {
      q: 'Which government agencies is Spine Advisory empanelled with?',
      a: list.length
        ? `Spine Advisory is empanelled with ${joinAnd(list.map((e) => e.short))}. ${list.map((e) => `With ${e.short}, the firm acts as ${lowerFirst(e.role)}`).join('; ')}.`
        : 'Spine Advisory is empanelled with central and state government agencies as consultants and transaction advisors.',
    },
    {
      q: 'What does it mean for a consultant to be empanelled?',
      a: 'An empanelment is a pre-qualification by a government agency: the consultant’s experience, team and financial standing are evaluated once, and the agency can then appoint the firm for assignments within the empanelled scope through a faster, competitive selection among panel members.',
    },
  ];
}
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1).replace(/\.$/, '');

@Component({
  selector: 'app-empanelments-page',
  imports: SHARED,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ok(); as p) {
      <app-page-hero eyebrow="About Us · Empanelments" title="Government Empanelments" [content]="p.site.pages?.['empanelments']"
        lead="Spine Advisory is empanelled with central and state agencies as consultants and transaction advisors for highways, logistics, ropeways, railways, PPP projects and land monetisation."
        banner="roads" [crumbs]="crumbs" />
      <app-sub-nav [links]="links" label="About Us" />

      <section class="py-20">
        <div class="wrap stack-12">
          <app-section-header eyebrow="Empanelled with" title="Trusted by India’s infrastructure agencies"
            lead="Each empanelment follows an evaluation of the firm’s experience, team and capability for the agency’s programme." />
          @if (p.site.empanelments.length) {
            <ul class="grid gap-6" revealGroup>
              @for (e of p.site.empanelments; track e.short) {
                <li class="g-col-12 g-col-md-6 g-col-lg-4 d-flex">
                  <article class="card empanelment d-flex flex-column w-100 p-7">
                    <div class="logo-plate d-flex align-items-center justify-content-center rounded border bg-white">
                      @if (e.logoUrl) { <img [src]="e.logoUrl" [alt]="e.short + ' logo'" class="logo" loading="lazy" decoding="async" /> }
                      @else { <span class="monogram" aria-hidden="true">{{ e.short }}</span> }
                    </div>
                    <h3 class="mt-5 card-title">{{ e.short }}</h3>
                    @if (e.name) { <p class="mt-1 fs-small fw-medium text-muted">{{ e.name }}</p> }
                    <p class="mt-3 d-flex align-items-start gap-2 fs-small text-ink-2"><span icon="check_circle" [size]="18" class="mt-0h text-cobalt"></span>{{ e.role }}</p>
                  </article>
                </li>
              }
            </ul>
          } @else {
            <p class="text-muted">Details of the firm’s empanelments will be published shortly.</p>
          }
        </div>
      </section>

      <section class="navy-field py-16 text-white">
        <div class="wrap grid gap-8 align-items-center">
          <div class="g-col-12 g-col-lg-5">
            <p class="eyebrow text-amber-soft">Exclusive mandates</p>
            <h2 class="mt-2 section-title text-white">Programme-level roles with NHLML</h2>
          </div>
          <ul class="g-col-12 g-col-lg-7 stack-4 fs-lead text-periwinkle">
            <li class="d-flex align-items-start gap-3"><span icon="verified" [size]="22" class="mt-0h text-amber-soft"></span>Programme Management Consultant for NHLML across its nationwide logistics and ropeway programmes.</li>
            <li class="d-flex align-items-start gap-3"><span icon="verified" [size]="22" class="mt-0h text-amber-soft"></span>Exclusive transaction advisor for public facilities, wayside amenities, intermodal stations and warehouse assets.</li>
          </ul>
        </div>
      </section>

      <app-faq-section [faqs]="faqs()" />
      <app-cta-band [phoneHref]="p.site.company.phoneLandlineHref" />
    } @else { <app-page-fallback [page]="page()" /> }
  `,
  styles: `
    .logo-plate { height: 6rem; padding: 0.75rem 1rem; }
    .logo { max-height: 100%; max-width: 100%; width: auto; object-fit: contain; }
    .monogram { font-size: 1.5rem; font-weight: 700; letter-spacing: 0.08em; color: var(--c-navy); }
  `,
})
export class EmpanelmentsPage extends PageBase<null> {
  readonly links = aboutLinks;
  readonly crumbs = [{ name: 'Home', href: '/' }, about, { name: 'Government Empanelments', href: '/about/empanelments/' }];
  readonly faqs = computed(() => (this.ok() ? empanelmentFaqs(this.ok()!.site) : []));
  protected meta(site: Site) {
    const names = site.empanelments.map((e) => e.short);
    return {
      title: site.pages?.['empanelments']?.title || 'Government Empanelments',
      description: names.length
        ? `Spine Advisory is empanelled with ${joinAnd(names)} as consultants and transaction advisors for infrastructure projects.`.slice(0, 200)
        : 'Government agencies with which Spine Advisory is empanelled as consultants and transaction advisors.',
      schema: [breadcrumbs(this.crumbs), faqPage(empanelmentFaqs(site))],
    };
  }
}

// ---------- National Footprint ----------
/** Map of India with the firm's locations. Pins are part of the image; the buttons over them open the details.
 *  Every location is also listed beside the map, so the information does not depend on the map. */
@Component({
  selector: 'app-footprint-map',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'active.set(null)', '(document:click)': 'outside($event)' },
  template: `
    <div class="map" [style.aspect-ratio]="'900 / 980'">
      <img src="/assets/footprint/india-map.webp" alt="" class="map-img" width="900" height="980" loading="lazy" decoding="async" />
      @for (l of locations(); track l.name; let i = $index) {
        <button type="button" class="pin" [class.hq]="l.headquarters" [class.on]="active() === i"
          [style.left.%]="l.x" [style.top.%]="l.y" [attr.aria-expanded]="active() === i" [attr.aria-describedby]="active() === i ? 'fp-tip' : null"
          [attr.aria-label]="l.name + (l.headquarters ? ' (headquarters)' : '')"
          (pointerenter)="hover(i, $event)" (pointerdown)="down(i)" (focus)="active.set(i)" (click)="toggle(i, $event)"></button>
      }
      @if (current(); as c) {
        <div id="fp-tip" role="tooltip" class="tip card shadow-overlay p-4" [class.below]="c.loc.y < 22"
             [style.--x]="c.loc.x + '%'" [style.top.%]="c.loc.y" (mouseleave)="active.set(null)">
          <p class="d-flex align-items-center gap-2 fw-semibold text-ink">
            <span icon="location_on" [size]="18" [class.text-danger]="c.loc.headquarters" [class.text-cobalt]="!c.loc.headquarters"></span>{{ c.loc.name }}
          </p>
          @if (c.loc.headquarters) { <p class="mt-1 eyebrow text-amber">Headquarters</p> }
          @if (c.clients.length) {
            <p class="mt-2 fs-small text-muted">Clients</p>
            <ul class="mt-1 d-flex flex-wrap gap-1">@for (x of c.clients; track x) { <li class="tag bg-mist text-navy">{{ x }}</li> }</ul>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .map { position: relative; width: 100%; max-width: 40rem; margin-inline: auto; }
    .map-img { display: block; width: 100%; height: 100%; }
    .pin {
      position: absolute; width: max(1.75rem, 5.5%); aspect-ratio: 1; transform: translate(-50%, -50%);
      border: 0; border-radius: 50%; background: transparent; cursor: pointer; padding: 0;
    }
    .pin::after {
      content: ''; position: absolute; inset: 12%; border-radius: 50%; border: 2px solid transparent;
      transition: border-color 150ms ease, transform 150ms ease;
    }
    .pin:hover::after, .pin.on::after { border-color: var(--c-amber); transform: scale(1.15); }
    .pin:focus-visible { outline: 3px solid var(--c-amber); outline-offset: 1px; }
    /* Centred over the pin (--x), but kept inside the map so it never runs off a narrow screen. */
    .tip {
      --w: min(17rem, 100%);
      position: absolute; z-index: 5; width: var(--w);
      left: clamp(0px, calc(var(--x) - var(--w) / 2), calc(100% - var(--w)));
      transform: translateY(calc(-100% - 1.4rem)); pointer-events: auto;
    }
    .tip.below { transform: translateY(1.4rem); }
    @media (prefers-reduced-motion: reduce) { .pin::after { transition: none; } }
  `,
})
export class FootprintMapComponent {
  readonly locations = input.required<FootprintLocation[]>();
  readonly active = signal<number | null>(null);
  readonly current = computed(() => {
    const i = this.active();
    const loc = i === null ? undefined : this.locations()[i];
    return loc ? { loc, clients: splitClients(loc.clients) } : null;
  });
  /** A mouse previews on hover; touch and keyboard open and close with a tap or Enter. */
  hover(i: number, e: PointerEvent) {
    if (e.pointerType === 'mouse') this.active.set(i);
  }
  /** Whether the pin's details were open when the tap or click began (a tap also focuses the pin, which opens them). */
  private openAtDown: boolean | null = null;
  down(i: number) {
    this.openAtDown = this.active() === i;
  }
  toggle(i: number, e: Event) {
    e.stopPropagation();
    const wasOpen = this.openAtDown ?? this.active() === i;
    this.openAtDown = null;
    const mouse = (e as PointerEvent).pointerType === 'mouse';
    this.active.set(mouse || !wasOpen ? i : null);
  }
  /** Any click or tap that is not on the open details closes them (pins stop their own clicks). */
  outside(e: Event) {
    if (!(e.target as Element | null)?.closest?.('#fp-tip')) this.active.set(null);
  }
}

const splitClients = (v?: string) => (v ?? '').split(',').map((x) => x.trim()).filter(Boolean);

function footprintFaqs(site: Site): Faq[] {
  const names = site.footprint.map((f) => f.name);
  const hq = site.footprint.find((f) => f.headquarters);
  return [
    {
      q: 'Where does Spine Advisory work in India?',
      a: names.length
        ? `Spine Advisory works across India, with projects and clients in ${joinAnd(names)}.${hq ? ` Its headquarters are in ${hq.name}.` : ''}`
        : 'Spine Advisory works with central and state agencies across India.',
    },
    {
      q: 'Which agencies does Spine Advisory work with across states?',
      a: `Across these locations the firm works with central agencies such as NHAI, MoRTH and NHLML and with state agencies and corporations${stateAgencies(site)}.`,
    },
  ];
}
function stateAgencies(site: Site) {
  const central = new Set(['NHAI', 'MoRTH', 'NHLML']);
  const others = [...new Set(site.footprint.flatMap((f) => splitClients(f.clients)).filter((c) => !central.has(c)))];
  return others.length ? ` including ${joinAnd(others.slice(0, 10))}` : '';
}

@Component({
  selector: 'app-footprint-page',
  imports: [...SHARED, FootprintMapComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ok(); as p) {
      <app-page-hero eyebrow="About Us · National Footprint" title="Our National Footprint" [content]="p.site.pages?.['footprint']"
        lead="From Jammu & Kashmir to Kerala, Spine Advisory advises central and state agencies on infrastructure projects across India."
        banner="highway-mountains" [crumbs]="crumbs" />
      <app-sub-nav [links]="links" label="About Us" />

      <section class="py-20">
        <div class="wrap grid gap-12 align-items-start">
          <div class="g-col-12 g-col-lg-6">
            <app-section-header eyebrow="Pan-India presence" [title]="p.site.footprint.length + ' locations, one firm'"
              lead="Select a pin to see the clients we work with at each location." />
            <div class="mt-8 card map-card p-4 p-md-6"><app-footprint-map [locations]="p.site.footprint" /></div>
            <p class="mt-4 d-flex flex-wrap gap-5 fs-small text-muted">
              <span class="d-flex align-items-center gap-2"><span class="legend hq"></span>Headquarters</span>
              <span class="d-flex align-items-center gap-2"><span class="legend"></span>Project locations</span>
            </p>
          </div>
          <div class="g-col-12 g-col-lg-6">
            <h2 class="eyebrow text-muted">Locations and clients</h2>
            <ul class="mt-4 tile-grid locations" revealGroup>
              @for (l of p.site.footprint; track l.name) {
                <li class="bg-white p-5">
                  <p class="d-flex align-items-center gap-2 fw-semibold text-ink">
                    <span icon="location_on" [size]="18" [class.text-danger]="l.headquarters" [class.text-cobalt]="!l.headquarters"></span>{{ l.name }}
                    @if (l.headquarters) { <span class="tag bg-amber-soft">Headquarters</span> }
                  </p>
                  @if (l.clients) { <p class="mt-2 fs-small text-muted">{{ l.clients }}</p> }
                </li>
              }
            </ul>
          </div>
        </div>
      </section>

      <app-faq-section [faqs]="faqs()" />
      <app-cta-band [phoneHref]="p.site.company.phoneLandlineHref" />
    } @else { <app-page-fallback [page]="page()" /> }
  `,
  styles: `
    .locations { grid-template-columns: minmax(0, 1fr); }
    @media (min-width: 640px) { .locations { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .legend { display: inline-block; width: 0.75rem; height: 0.75rem; border-radius: 50%; background: var(--c-navy); }
    .legend.hq { background: #c00000; }
    .bg-amber-soft { background: #fff4dc; color: #7a5200; }
  `,
})
export class FootprintPage extends PageBase<null> {
  readonly links = aboutLinks;
  readonly crumbs = [{ name: 'Home', href: '/' }, about, { name: 'National Footprint', href: '/about/footprint/' }];
  readonly faqs = computed(() => (this.ok() ? footprintFaqs(this.ok()!.site) : []));
  protected meta(site: Site) {
    return {
      title: site.pages?.['footprint']?.title || 'Our National Footprint',
      description: `Spine Advisory advises central and state agencies across India, including ${joinAnd(site.footprint.slice(0, 6).map((f) => f.name))}.`.slice(0, 200),
      schema: [breadcrumbs(this.crumbs), faqPage(footprintFaqs(site))],
    };
  }
}
