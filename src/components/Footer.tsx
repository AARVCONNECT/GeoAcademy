import { MapPin, Mail, Phone, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Basic Course', href: '#courses' },
    { label: 'Intermediate Course', href: '#courses' },
    { label: 'Professional Course', href: '#courses' },
    { label: 'Download Resources', href: '#resources' },
    { label: 'Career Opportunities', href: '#careers' },
  ];

  const resourceLinks = [
    { label: 'QGIS Official Site', href: 'https://qgis.org' },
    { label: 'QGIS Documentation', href: 'https://docs.qgis.org' },
    { label: 'OpenStreetMap', href: 'https://openstreetmap.org' },
    { label: 'GIS Stack Exchange', href: 'https://gis.stackexchange.com' },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const id = href.replace('#', '');
      if (id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="section-container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); scrollToSection('#'); }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-foreground">QGIS Academy</span>
              </div>
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Professional Open Source GIS Training Academy dedicated to creating 
              industry-ready geospatial professionals.
            </p>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>training@qgisacademy.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>www.qgisacademy.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">External Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Training Modes */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Training Modes</h3>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-3">
                <span className="text-sm font-medium text-foreground">Online Live Classes</span>
                <p className="text-xs text-muted-foreground">Interactive sessions via video conferencing</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-3">
                <span className="text-sm font-medium text-foreground">Offline Classroom</span>
                <p className="text-xs text-muted-foreground">In-person training at our centers</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-3">
                <span className="text-sm font-medium text-foreground">Hybrid Learning</span>
                <p className="text-xs text-muted-foreground">Best of both online and offline</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© {currentYear} QGIS Training Academy. All rights reserved.</p>
          <p>Powered by Open Source GIS Technologies</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
