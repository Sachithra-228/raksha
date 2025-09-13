import Link from "next/link";
import { Car, Camera, Mountain, MapPin, Mail, Phone, MapPin as Location } from "lucide-react";

export function Footer() {
  const services = [
    { name: "Chauffeured Cars", href: "/cars", icon: Car },
    { name: "Adventure Activities", href: "/activities", icon: Mountain },
    { name: "Photographers", href: "/photographers", icon: Camera },
    { name: "Tour Packages", href: "/tours", icon: MapPin },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">R</span>
              </div>
              <span className="text-xl font-bold">Raksha</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted partner for premium travel experiences in Sri Lanka. 
              Book chauffeured cars, adventure activities, photographers, and curated tours.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>hello@raksha.lk</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>+94 11 234 5678</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Location className="h-4 w-4" />
              <span>Colombo, Sri Lanka</span>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <service.icon className="h-4 w-4" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest offers and travel tips.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-sm border rounded-md bg-background"
              />
              <button className="w-full px-3 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 Raksha. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Available in</span>
              <div className="flex space-x-2">
                <span className="px-2 py-1 bg-muted rounded text-xs">English</span>
                <span className="px-2 py-1 bg-muted rounded text-xs">සිංහල</span>
                <span className="px-2 py-1 bg-muted rounded text-xs">தமிழ்</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
