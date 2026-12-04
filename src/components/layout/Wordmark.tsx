import { profile } from '../../data/profile';

/** The existing </MihirPanchal> identity, kept and refined: mono type, plum slash that tilts on hover. */
export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a className="wordmark" href="#top" aria-label={`${profile.name}, back to top`} onClick={onClick}>
      <span className="wordmark__bracket">&lt;</span>
      <span className="wordmark__slash">/</span>
      <span className="wordmark__name">{profile.handle}</span>
      <span className="wordmark__bracket">&gt;</span>
    </a>
  );
}
