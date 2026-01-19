// VIEWING: Third Coast Labs Portfolio Shell
// To switch to BlueSpaceOS: copy content from /bluespace-app-backup.tsx

import { SectionHeader } from "./components/ui/SectionHeader";
import { Button } from "./components/ui/Button";
import { GlassPanel } from "./components/ui/GlassPanel";
import { ProductCard } from "./components/ProductCard";
import { TCLBadge } from "./components/TCLBadge";
import { ThemeToggle } from "./components/ui/ThemeToggle";
import { TCLToaster } from "./components/ui/Toast";
import logo from "figma:asset/b7764bedf6d9c4feecdd6e9b8db7d3ae2cd6b332.png";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <TCLToaster />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--color-surface-glass)] border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-28 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Third Coast Labs"
              className={`h-24 md:h-32 lg:h-36 w-auto transition-transform group-hover:scale-105 ${
                theme === "light" ? "brightness-0" : ""
              }`}
            />
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#products"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              Work
            </a>
            <a
              href="#system"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              Design System
            </a>
            <a
              href="#about"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              About
            </a>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-16">
        <div className="max-w-5xl w-full space-y-12">
          <SectionHeader
            index="001"
            label="THIRD COAST LABS"
            title="Designing Digital"
            outlineWord="Experiences"
            subtitle="Product designer crafting interactive prototypes with a signature Neo-Brutalist Noir Techno-Editorial aesthetic"
          />

          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              View Work →
            </Button>
            <Button variant="ghost" size="lg">
              Explore System
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center gap-2 pt-12 animate-bounce">
            <div className="text-xs font-mono text-[var(--color-text-tertiary)]">
              SCROLL
            </div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[var(--color-text-tertiary)]"
            >
              <path
                d="M12 5v14m0 0l-7-7m7 7l7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="py-[var(--space-section-y-mobile)] lg:py-[var(--space-section-y-desktop)] px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionHeader
            index="002"
            label="PORTFOLIO"
            title="Design Prototypes"
            subtitle="Interactive product design explorations showcasing the Third Coast Labs design system across different domains"
          />

          {/* Product Grid - Ready for real products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Example product cards - replace with real products */}
            <ProductCard
              index="002.1"
              name="[Prototype Name]"
              description="Market validation interface exploring data-driven decision making and competitive analysis"
              accent="#2dd4bf"
              status="coming-soon"
            />
            <ProductCard
              index="002.2"
              name="[Prototype Name]"
              description="Analytics dashboard design with real-time insights and visual reporting systems"
              accent="#d4a574"
              status="coming-soon"
            />
            <ProductCard
              index="002.3"
              name="[Prototype Name]"
              description="Creative toolkit interface for modern design and development workflows"
              accent="#8b5cf6"
              status="coming-soon"
            />
          </div>

          {/* Empty State Message */}
          <GlassPanel className="p-12 text-center" grain>
            <p className="text-[var(--color-text-secondary)] mb-4">
              More prototypes coming soon
            </p>
            <p className="text-sm text-[var(--color-text-tertiary)] font-mono">
              INSERT_NEW_PROTOTYPES_HERE
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* Design System Section */}
      <section
        id="system"
        className="py-[var(--space-section-y-mobile)] lg:py-[var(--space-section-y-desktop)] px-6 lg:px-8 bg-[var(--color-surface)]"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <SectionHeader
            index="003"
            label="DESIGN SYSTEM"
            title="Neo-Brutalist Noir"
            outlineWord="Techno-Editorial"
            subtitle="A hybrid design system fusing Swiss-grid discipline, brutalist structure, control-room precision, and magazine-style typography with dark luxury finish"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* System Principles */}
            <GlassPanel className="p-8" elevated>
              <h3 className="text-xl mb-4">Visual DNA</h3>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Monochrome-first (90-95% neutral palette)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Typographic-first layout</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Swiss grid discipline</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Neo-brutalist bones</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Luxury noir finish</span>
                </li>
              </ul>
            </GlassPanel>

            {/* Tech Stack */}
            <GlassPanel className="p-8" elevated>
              <h3 className="text-xl mb-4">Technology</h3>
              <ul className="space-y-3 text-[var(--color-text-secondary)]">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>React + TypeScript</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Tailwind CSS v4</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Design tokens (CSS variables)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>WCAG AA accessible</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--color-text-primary)]">—</span>
                  <span>Dark-first theming</span>
                </li>
              </ul>
            </GlassPanel>
          </div>

          <div className="text-center">
            <Button variant="secondary" size="lg">
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-[var(--space-section-y-mobile)] lg:py-[var(--space-section-y-desktop)] px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          <SectionHeader
            index="004"
            label="ABOUT"
            title="Third Coast Labs"
            subtitle="A design portfolio showcasing interactive prototypes crafted with a signature aesthetic and systematic approach"
          />

          <GlassPanel className="p-12" grain elevated>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Third Coast Labs is a design brand specializing in product
                interface design and interactive prototyping. Every prototype
                is designed using the Neo-Brutalist Noir Techno-Editorial design
                system—a signature aesthetic that fuses precision, luxury, and utility.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                The goal is simple: create instantly recognizable design work that
                feels premium, functions intuitively, and demonstrates systematic
                thinking. Each prototype shares the same visual DNA while exploring
                different product domains, from data validation to analytics to
                creative tooling.
              </p>
            </div>
          </GlassPanel>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* TCL Badge */}
            <TCLBadge />

            {/* Copyright */}
            <div className="text-sm text-[var(--color-text-tertiary)] font-mono">
              © 2025 THIRD COAST LABS
            </div>

            {/* Links */}
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                GitHub
              </a>
              <a
                href="#"
                className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;