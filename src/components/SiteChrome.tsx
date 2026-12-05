import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';
import { hasResearch } from '@/lib/research';
import { getNotes } from '@/lib/notes';

const { personal } = portfolioData;

export function SiteHeader() {
  return (
    <header className="masthead">
      <div className="page">
        <Link href="/" className="brand">
          {personal.name}
        </Link>
        <nav aria-label="Main">
          {/* Sections stay out of the nav until they have something published. */}
          <NavLinks
            hidden={[
              ...(getNotes().length ? [] : ['/notes']),
              ...(hasResearch() ? [] : ['/research']),
            ]}
          />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="page">
        <span>
          © {new Date().getFullYear()} {personal.name} · {personal.location}
        </span>
        <nav aria-label="Elsewhere">
          <a href={personal.github}>GitHub</a>
          <a href={personal.linkedin}>LinkedIn</a>
          <a href={personal.medium}>Medium</a>
          <a href="/feed.xml">RSS</a>
        </nav>
      </div>
    </footer>
  );
}
