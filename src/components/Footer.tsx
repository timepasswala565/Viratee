import { Clock, Mail, MapPin } from 'lucide-react';
import { FilterCategory, PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenPolicy: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onSelectCategory, onOpenPolicy }: FooterProps) {
  return (
    <footer
      id="contact-footer"
      className="bg-chocolate-brown text-soft-beige pt-14 pb-8 px-4 sm:px-6 lg:px-8 border-t border-soft-beige/15"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-soft-beige/15">
        {/* Brand Column */}
        <div className="flex flex-col gap-3">
          <span className="font-headline text-[22px] font-semibold text-warm-cream">
            Crumb &amp; Co.
          </span>
          <span className="font-script text-[24px] text-soft-beige leading-tight">
            A Little Sweetness. A Lot of Love.
          </span>
          <p className="font-body text-[15px] text-soft-beige/80 max-w-xs leading-relaxed">
            Artisan cakes, handcrafted brownies, and celebration desserts baked fresh daily using
            single-origin Belgian couverture and cultured butter.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-[18px] font-semibold text-warm-cream">Quick Links</h3>
          <ul className="flex flex-col gap-2 font-body text-[15px]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'top')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Menu &amp; Catalogue
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'our-story')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Our Story
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'blogs')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Baking Journal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'newsletter')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Pastry Club
              </button>
            </li>
          </ul>
        </div>

        {/* Menu Categories */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-[18px] font-semibold text-warm-cream">
            Menu Categories
          </h3>
          <ul className="flex flex-col gap-2 font-body text-[15px]">
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('Cakes')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Celebration Cakes
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('Cheesecakes')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Cheesecakes &amp; Entremets
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('Brownies')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Fudge Brownies &amp; Cookies
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('Pastries')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Croissants &amp; Pastries
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('Hampers')}
                className="hover:text-warm-cream transition-colors cursor-pointer"
              >
                Festive Hampers
              </button>
            </li>
          </ul>
        </div>

        {/* Visit & Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-[18px] font-semibold text-warm-cream">
            Visit &amp; Contact
          </h3>
          <ul className="flex flex-col gap-2.5 font-body text-[15px] text-soft-beige/90">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-1 shrink-0 text-soft-beige/80" aria-hidden="true" />
              <span>14 Willow Bakery Lane, Bandra West, Mumbai</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 shrink-0 text-soft-beige/80" aria-hidden="true" />
              <span>Daily: 9:00 AM – 10:00 PM</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-soft-beige/80" aria-hidden="true" />
              <a href="mailto:hello@crumbandco.demo" className="hover:text-warm-cream transition-colors">
                hello@crumbandco.demo
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[14px] text-soft-beige/80">
        <span>© 2026 Crumb &amp; Co. — The Art of Indulgence. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="hover:text-warm-cream transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('terms')}
            className="hover:text-warm-cream transition-colors cursor-pointer"
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}
