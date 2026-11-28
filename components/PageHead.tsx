import Bend from './motion/Bend';
import Fade from './motion/Fade';

type Props = {
  /** Condensed caps line of the H1. */
  title: string;
  /** Italic serif line of the H1. */
  accent?: React.ReactNode;
  /** Mono labels above the title (left, right). */
  kicker?: React.ReactNode;
  kickerRight?: React.ReactNode;
  intro?: React.ReactNode;
  meta?: React.ReactNode[];
  className?: string;
  children?: React.ReactNode;
};

/** Big condensed page title that bends in on load, with an italic accent line and a mono kicker. */
export default function PageHead({ title, accent, kicker, kickerRight, intro, meta, className = '', children }: Props) {
  // Short titles are sized to fill the column on one line; long ones wrap at a fixed scale.
  const fit = title.length <= 14;
  return (
    <header className={`ph wrap${fit ? ' fit' : ''} ${className}`}>
      {kicker || kickerRight ? (
        <Fade className="ph-top label soft">
          <span>{kicker}</span>
          {kickerRight ? <span>{kickerRight}</span> : null}
        </Fade>
      ) : null}
      <h1 className="ph-title" style={fit ? ({ '--chars': Math.max(title.length, 5) } as React.CSSProperties) : undefined}>
        <Bend className="ph-a" delay={0.08}>
          {title}
        </Bend>
        {accent ? (
          <>
            {' '}
            <Bend className="ph-b" delay={0.2}>
              {accent}
            </Bend>
          </>
        ) : null}
      </h1>
      {intro ? (
        <Fade className="ph-intro" delay={0.35}>
          {intro}
        </Fade>
      ) : null}
      {meta?.length ? (
        <Fade as="ul" className="ph-meta label soft" delay={0.5}>
          {meta.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </Fade>
      ) : null}
      {children}
    </header>
  );
}
