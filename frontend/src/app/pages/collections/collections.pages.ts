// Sectors: one index page and one detail template. The former Industries and Strategic Pillars were merged into
// Sectors (their old URLs redirect here).
import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { bannerOg } from '../../core/banners';
import { sectionId } from '../../core/format';
import type { Faq, Practice, Project, Sector, Site } from '../../core/models';
import { breadcrumbs, faqPage, itemList, service } from '../../core/schema';
import { PracticeCardComponent, SectorCardComponent } from '../../shared/cards';
import { ProjectCardComponent } from '../../shared/content-cards';
import { IconComponent } from '../../shared/icon.component';
import { MOTION } from '../../shared/motion.directives';
import { PageBase, PageFallbackComponent } from '../../shared/page-base';
import { PageHeroComponent } from '../../shared/page-hero.component';
import { SectionHeaderComponent } from '../../shared/section-header.component';
import { CtaBandComponent, FaqSectionComponent } from '../../shared/sections';

const SHARED = [
  RouterLink, IconComponent, PageHeroComponent, SectionHeaderComponent, SectorCardComponent, PracticeCardComponent, ProjectCardComponent,
  FaqSectionComponent, CtaBandComponent, PageFallbackComponent, ...MOTION,
];

// ---------- Index page ----------
const sectorsFaqs = (items: Sector[]): Faq[] => [
  {
    q: 'Which sectors does Spine Advisory advise on?',
    a: `Spine Advisory advises across ${items.length} sectors: ${items.map((s) => s.shortTitle).join(', ').replace(/, ([^,]*)$/, ' and $1')}. In each, the firm combines transaction advisory, financial modelling, engineering and project management so that projects move from concept to financial close and implementation with one accountable team.`,
  },
  {
    q: 'Does Spine Advisory work for government authorities or private developers?',
    a: 'Spine Advisory works for both. Government authorities such as NHAI, MoRTH, NHLML and RLDA engage the firm to prepare and procure projects — feasibility, structuring, DPRs, bid documents and bid process management — while developers, contractors and investors engage it for bid support, project finance, due diligence and contract management.',
  },
];

@Component({
  selector: 'app-sectors-page',
  imports: SHARED,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ok(); as p) {
      <app-page-hero eyebrow="Domain foundation since 2010" title="Sectors We Advise" [content]="p.site.pages?.['sectors']"
        lead="From project conceptualisation to commercial operation, Spine Advisory delivers integrated financial, commercial and engineering advisory across highways, metro, railways, ports, logistics, ropeways, real estate, digital infrastructure and energy."
        banner="roads" [crumbs]="crumbs" />
      <section class="py-20">
        <div class="wrap stack-12">
          <div class="d-flex flex-column justify-content-between gap-6 flex-md-row align-items-md-end">
            <app-section-header eyebrow="Sector coverage" title="Where we work" lead="Each sector practice brings together policy knowledge, concession structuring and on-the-ground engineering judgement." />
            <a routerLink="/projects" class="link-arrow flex-shrink-0">See our projects <span icon="arrow_forward" [size]="16"></span></a>
          </div>
          <div class="grid gap-6" revealGroup>
            @for (s of p.data; track s.slug) { <app-sector-card [item]="s" [href]="'/sectors/' + s.slug" class="g-col-12 g-col-md-6 g-col-lg-4" /> }
            <!-- Same ending as the sector grid on the home page. -->
            <a routerLink="/contact" class="group g-col-12 g-col-md-6 g-col-lg-4 d-flex flex-column justify-content-between rounded border bg-white p-7">
              <span>
                <span class="eyebrow text-cobalt">Have a project in mind?</span>
                <span class="mt-3 d-block font-serif fs-h2 text-ink">Discuss your mandate with a partner</span>
                <span class="mt-2 d-block fs-small text-muted">Feasibility, structuring, bid process, financing or independent review — tell us where your project stands.</span>
              </span>
              <span class="mt-8 d-inline-flex align-items-center gap-1 fw-semibold text-cobalt gh-gap-2">Start a conversation <span icon="arrow_forward" [size]="16"></span></span>
            </a>
            @if (p.data.length % 3 === 1) {
              <a routerLink="/projects" class="group g-col-12 g-col-md-6 g-col-lg-4 d-flex flex-column justify-content-between rounded navy-field p-7 text-white">
                <span>
                  <span class="eyebrow text-amber-soft">Key projects</span>
                  <span class="mt-3 d-block font-serif fs-h2">Ropeways, logistics parks, ports, metro and highways</span>
                </span>
                <span class="mt-8 d-inline-flex align-items-center gap-1 fw-semibold gh-gap-2">View our projects <span icon="arrow_forward" [size]="16"></span></span>
              </a>
            }
          </div>
        </div>
      </section>
      <app-faq-section [faqs]="faqs()" />
      <app-cta-band [phoneHref]="p.site.company.phoneLandlineHref" />
    } @else { <app-page-fallback [page]="page()" /> }
  `,
})
export class SectorsPage extends PageBase<Sector[]> {
  readonly crumbs = [{ name: 'Home', href: '/' }, { name: 'Sectors', href: '/sectors/' }];
  readonly faqs = computed(() => sectorsFaqs(this.ok()?.data ?? []));
  protected meta(site: Site, d: Sector[]) {
    return {
      title: site.pages?.['sectors']?.title || 'Sectors We Advise',
      description: 'Advisory for highways, metro, railways and intermodal stations, ports, logistics parks, ropeways, wayside amenities, real estate, digital infrastructure and energy.',
      schema: [breadcrumbs(this.crumbs), itemList(d.map((s) => ({ name: s.title, path: `/sectors/${s.slug}/` }))), faqPage(sectorsFaqs(d))],
    };
  }
}

// ---------- Detail page ----------
export interface DetailData { item: Sector; siblings: Sector[]; practices: Practice[]; projects: Project[] }

@Component({
  selector: 'app-sector-detail-page',
  imports: SHARED,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ok(); as p) {
      @let item = p.data.item;
      <app-page-hero [eyebrow]="item.tag" [title]="item.title" [lead]="item.summary" [banner]="item.banner" [crumbs]="crumbs()">
        <div class="d-flex flex-wrap gap-3 pt-3">
          <a routerLink="/contact" class="btn btn-amber"><span icon="event_available" [size]="18"></span> Discuss a mandate</a>
          <a [routerLink]="[]" fragment="scope" class="btn btn-ghost-dark">Advisory scope <span icon="arrow_downward" [size]="18"></span></a>
        </div>
      </app-page-hero>

      <section class="py-16 py-lg-20">
        <div class="wrap grid gap-12">
          <article class="g-col-12 g-col-lg-8">
            <div class="card border-accent-left p-6 p-md-8">
              <p class="eyebrow text-amber">In brief</p>
              <p class="mt-3 font-serif fs-quote text-ink">{{ item.answer }}</p>
            </div>
            <div id="scope" class="mt-12 stack-12 scroll-mt-32">
              @for (s of item.sections; track s.heading) {
                <section [attr.aria-labelledby]="sid(s.heading)">
                  <h2 [id]="sid(s.heading)" class="serif-h2">{{ s.heading }}</h2>
                  <div class="prose-spine mt-4">
                    @for (para of s.body; track $index) { <p>{{ para }}</p> }
                    @if (s.bullets?.length) { <ul>@for (b of s.bullets; track b) { <li>{{ b }}</li> }</ul> }
                  </div>
                </section>
              }
            </div>
          </article>
          <aside class="g-col-12 g-col-lg-4 stack-6">
            <div class="card sticky-panel p-6">
              <p class="eyebrow text-muted">Advisory highlights</p>
              <ul class="mt-4 stack-3">
                @for (h of item.highlights; track h) { <li class="d-flex align-items-start gap-3 fs-small text-ink-2"><span icon="check_circle" [size]="18" class="highlight-icon text-cobalt"></span>{{ h }}</li> }
              </ul>
              <a routerLink="/contact" class="btn btn-primary mt-6 w-100">Request a briefing</a>
              <a routerLink="/about/team" class="mt-3 d-flex align-items-center justify-content-center gap-1 fs-small fw-semibold text-cobalt hover-underline">Meet the team <span icon="arrow_forward" [size]="16"></span></a>
            </div>
          </aside>
        </div>
      </section>

      @if (p.data.projects.length) {
        <section class="border-top bg-mist py-16" aria-labelledby="sector-projects">
          <div class="wrap">
            <div class="d-flex align-items-end justify-content-between gap-6">
              <div>
                <p class="eyebrow text-cobalt">Key projects</p>
                <h2 id="sector-projects" class="mt-2 serif-h2">{{ item.shortTitle }} projects</h2>
              </div>
              <a routerLink="/projects" [queryParams]="{ sector: item.slug }" class="link-arrow fs-sm flex-shrink-0">All {{ item.shortTitle.toLowerCase() }} projects <span icon="arrow_forward" [size]="16"></span></a>
            </div>
            <div class="mt-8 grid gap-6" revealGroup>
              @for (pr of p.data.projects.slice(0, 6); track pr.slug) { <app-project-card [project]="pr" class="g-col-12 g-col-md-6 g-col-lg-4" /> }
            </div>
          </div>
        </section>
      }

      @if (related().length) {
        <section class="border-top border-bottom bg-white py-16">
          <div class="wrap">
            <p class="eyebrow text-cobalt">Capabilities applied</p>
            <h2 class="mt-2 serif-h2">Services we bring to this sector</h2>
            <div class="mt-8 grid gap-6">
              @for (pr of related(); track pr.slug) { <app-practice-card [practice]="pr" class="g-col-12 g-col-md-6 g-col-lg-4" /> }
            </div>
          </div>
        </section>
      }

      <app-faq-section [faqs]="item.faqs" [title]="item.shortTitle + ': common questions'" />

      @if (others().length) {
        <section class="bg-mist py-16">
          <div class="wrap">
            <div class="d-flex align-items-end justify-content-between gap-6">
              <h2 class="serif-h2">More sectors</h2>
              <a routerLink="/sectors" class="link-arrow fs-sm">View all <span icon="arrow_forward" [size]="16"></span></a>
            </div>
            <div class="mt-8 grid gap-6">
              @for (s of others(); track s.slug) { <app-sector-card [item]="s" [href]="'/sectors/' + s.slug" class="g-col-12 g-col-md-4" /> }
            </div>
          </div>
        </section>
      }
      <app-cta-band [phoneHref]="p.site.company.phoneLandlineHref" />
    } @else { <app-page-fallback [page]="page()" /> }
  `,
  styles: `.highlight-icon { margin-top: 1px; }`,
})
export class SectorDetailPage extends PageBase<DetailData> {
  readonly sid = sectionId;
  readonly crumbs = computed(() => {
    const it = this.ok()?.data.item;
    return [{ name: 'Home', href: '/' }, { name: 'Sectors', href: '/sectors/' }, ...(it ? [{ name: it.shortTitle, href: `/sectors/${it.slug}/` }] : [])];
  });
  readonly related = computed(() => {
    const d = this.ok()?.data;
    // In the services catalogue order.
    return d ? d.practices.filter((p) => d.item.relatedPractices.includes(p.slug)) : [];
  });
  readonly others = computed(() => {
    const d = this.ok()?.data;
    if (!d) return [];
    // The next sectors in menu order, wrapping around, so every sector links onwards.
    const i = d.siblings.findIndex((s) => s.slug === d.item.slug);
    const rest = [...d.siblings.slice(i + 1), ...d.siblings.slice(0, Math.max(i, 0))].filter((s) => s.slug !== d.item.slug);
    return rest.slice(0, 3);
  });
  protected meta(_s: Site, d: DetailData) {
    const it = d.item;
    const path = `/sectors/${it.slug}/`;
    return {
      title: `${it.title} Advisory`,
      description: it.metaDescription,
      image: bannerOg(it.banner),
      schema: [breadcrumbs(this.crumbs()), service({ name: `${it.title} Advisory`, description: it.answer, path, serviceType: it.highlights }), faqPage(it.faqs)],
    };
  }
}
