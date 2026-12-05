import type { ReactNode } from 'react';
import { PageLink } from './controls';
import { foldedEdge } from './design-assets';

const chapters = ['details', 'experience', 'story', 'weekend'];
const titles = ['WHO’S IN THIS UNIVERSE?', 'WHAT HAVE YOU BUILT WITH?', 'TELL US YOUR STORY', 'PLAN YOUR WEEKEND'];

export function PositionedSection({ x, y, width, height, rotation = 0, children }: { x: number; y: number; width: number; height: number; rotation?: number; children: ReactNode }) {
  return <div className="section" style={{ left: x, top: y, width, height, rotate: `${rotation}deg`, transformOrigin: 'top left' }}>{children}</div>;
}

export function ChapterChrome({ chapter }: { chapter: number }) {
  return <>
    <header className="masthead"><strong>HACKAI</strong><span>ISSUE NO. 2027</span><span>APPLICATION / 0{chapter} OF 04</span></header>
    <div className="chapter-label">PAGE 0{chapter} / 04</div>
    <h1 className="chapter-title">{titles[chapter - 1]}</h1>
    <nav className="page-nav" aria-label="Application navigation">
      <PageLink to={chapter === 1 ? 'cover' : chapters[chapter - 2]}>{chapter === 1 ? '← COVER' : '← PREVIOUS PAGE'}</PageLink>
      <div className="progress">{chapters.map((id, index) => <PageLink key={id} to={id} aria-label={`Go to chapter ${index + 1}`} className={index < chapter ? 'complete' : ''} />)}</div>
      <PageLink className="next" to={chapter === 4 ? 'confirmation' : chapters[chapter]}>{chapter === 4 ? 'SUBMIT APPLICATION →' : 'NEXT CHAPTER →'}</PageLink>
    </nav>
    <img alt="" className="fold" src={foldedEdge} />
  </>;
}
