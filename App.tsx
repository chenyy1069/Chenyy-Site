import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, FolderClosed, Github, Heart, Keyboard, LucideIcon, Mail, Moon, Sun } from 'lucide-react';
import { ContactModal } from './components/modals/ContactModal';
import { DonationModal } from './components/modals/DonationModal';
import { CryptoModal } from './components/modals/CryptoModal';
import { ImagePopup } from './components/overlays/ImagePopup';
import { Greeting, Seascape } from './components/Artwork';
import { useTheme } from './components/hooks';

const GITHUB_URL = 'https://github.com/chenyy1069';
const PROJECTS_URL = 'https://navigation.chenyy.cc';

interface LinkBodyProps {
  icon: LucideIcon;
  label: string;
  zh: string;
  meta: string;
  external?: boolean;
}

function LinkBody({ icon: Icon, label, zh, meta, external }: LinkBodyProps) {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <>
      <Icon className="link-icon" strokeWidth={1.7} aria-hidden="true" />
      <span className="link-label" lang="en">{label}</span>
      <span className="link-zh">{zh}</span>
      <span className="link-meta">{meta}</span>
      <Arrow className="link-arrow" strokeWidth={1.6} aria-hidden="true" />
    </>
  );
}

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isCryptoOpen, setIsCryptoOpen] = useState(false);
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [signal, setSignal] = useState(0);
  const { theme, toggle } = useTheme();

  // The entrance sequence is pure CSS; drop its class once it has played.
  useEffect(() => {
    const id = window.setTimeout(() => document.documentElement.classList.remove('is-entering'), 1200);
    return () => window.clearTimeout(id);
  }, []);

  const anyOpen = isContactOpen || isDonationOpen || isCryptoOpen || qrImage !== null;

  // Single-key shortcuts only apply to the home screen.
  useEffect(() => {
    if (anyOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      switch (e.key.toLowerCase()) {
        case 'c':
          setIsContactOpen(true);
          break;
        case 'd':
          setIsDonationOpen(true);
          break;
        case 'g':
          window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
          break;
        case 'p':
          window.open(PROJECTS_URL, '_blank', 'noopener,noreferrer');
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [anyOpen]);

  return (
    <>
      <div className="shell">
        <header className="site-header" style={{ '--turns': signal } as React.CSSProperties}>
          <span className="wordmark">
            <span className="brand-mark" aria-hidden="true" />
            chenyy.cc
          </span>
          <button
            type="button"
            className="theme-switch"
            onClick={() => {
              toggle();
              setSignal((n) => n + 1);
            }}
            aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            aria-pressed={theme === 'dark'}
          >
            <Sun size={19} aria-hidden="true" />
            <Moon size={18} aria-hidden="true" />
          </button>
        </header>

        <main className="card">
          <Greeting />
          <nav className="links" aria-label="Links">
            <button type="button" className="link" aria-keyshortcuts="c" aria-haspopup="dialog" onClick={() => setIsContactOpen(true)}>
              <LinkBody icon={Mail} label="Contact" zh="联系" meta="1@chenyy.cc" />
            </button>
            <button type="button" className="link" aria-keyshortcuts="d" aria-haspopup="dialog" onClick={() => setIsDonationOpen(true)}>
              <LinkBody icon={Heart} label="Donate" zh="打赏" meta="Alipay · WeChat · Crypto" />
            </button>
            <a className="link" aria-keyshortcuts="g" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <LinkBody icon={Github} label="GitHub" zh="代码" meta="github.com/chenyy1069" external />
            </a>
            <a className="link" aria-keyshortcuts="p" href={PROJECTS_URL} target="_blank" rel="noopener noreferrer">
              <LinkBody icon={FolderClosed} label="Projects" zh="项目" meta="navigation.chenyy.cc" external />
            </a>
          </nav>
          <Seascape signal={signal} />
        </main>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} ChenYY</span>
          <svg className="waves" viewBox="0 0 64 16" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
            <path d="M0 5q8-8 16 0t16 0 16 0 16 0M0 12q8-8 16 0t16 0 16 0 16 0" />
          </svg>
          <span className="footer-keys">
            <Keyboard size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>Shortcuts</span>
            <kbd>C</kbd><kbd>D</kbd><kbd>G</kbd><kbd>P</kbd>
          </span>
        </footer>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        onOpenCrypto={() => setIsCryptoOpen(true)}
        onShowImage={(url) => setQrImage(url)}
      />

      <CryptoModal isOpen={isCryptoOpen} onClose={() => setIsCryptoOpen(false)} />

      <ImagePopup imageUrl={qrImage} onClose={() => setQrImage(null)} />
    </>
  );
}
