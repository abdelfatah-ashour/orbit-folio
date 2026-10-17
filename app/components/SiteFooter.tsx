import { studio } from "../data/projects";
import { OrbitMark } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="footer-word" aria-hidden="true">
        <OrbitMark />
        Orbit
      </p>
      <div className="footer-notes">
        <p>
          {studio.product} is a concept portfolio. Orbit, its team and every
          client and project on this page are fictional; covers are generated
          in the browser from each project’s colour.
        </p>
        <a className="text-link" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
