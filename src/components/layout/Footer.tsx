import { profile } from '../../data/profile';
import { FoxMark } from './FoxMark';
import { ArrowUpRight } from '../ui/icons';

/** Site footer. The copyright year is read from the clock, so it never goes stale. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="mono">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <FoxMark size={36} className="site-footer__fox" />
        <p className="mono site-footer__links">
          <a href="#top">Back to top</a>
          <a href={profile.resume} download>
            Resume
          </a>
          <a href={profile.github} rel="noopener noreferrer" target="_blank">
            GitHub <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}
