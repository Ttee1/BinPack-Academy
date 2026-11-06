import { useState } from "react";
import ColorChangeCards from "@/components/ui/color-change-card";
import { Feature } from "@/components/ui/feature-section-with-bento-grid";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";

export default function DemoOne() {
  return <ColorChangeCards />;
}

export function FeatureDemo() {
  return (
    <div className="w-full">
      <Feature />
    </div>
  );
}

export function NavbarDemo() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <Navbar className="top-2" />
      <p className="text-black dark:text-white">
        The Navbar will show on top of the page
      </p>
    </div>
  );
}

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div
      className={`fixed top-10 inset-x-0 max-w-2xl mx-auto z-50 ${className || ""}`}
    >
      <Menu setActive={setActive}>
        <MenuItem setActive={setActive} active={active} item="Services">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/web-dev">Web Development</HoveredLink>
            <HoveredLink href="/interface-design">Interface Design</HoveredLink>
            <HoveredLink href="/seo">Search Engine Optimization</HoveredLink>
            <HoveredLink href="/branding">Branding</HoveredLink>
          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Products">
          <div className="text-sm grid grid-cols-2 gap-10 p-4">
            <ProductItem
              title="BinpackR"
              href="#"
              src="/assets/aistudio/BinpackR-1009x1024.png"
              description="On-demand residential waste & recycling collection."
            />
            <ProductItem
              title="BinpackM"
              href="#"
              src="/assets/aistudio/BinpackM_Tablet-1024x833.png"
              description="IoT telemetry & dynamic municipal fleet dispatch."
            />
            <ProductItem
              title="BinpackE"
              href="#"
              src="/assets/aistudio/BinpackE-1009x1024.png"
              description="Scope 3 ESG reporting & corporate manifests."
            />
            <ProductItem
              title="Driver Hub"
              href="#"
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
              description="Join the driver collection fleet and earn weekly."
            />
          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Pricing">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="#">Hobby</HoveredLink>
            <HoveredLink href="#">Individual</HoveredLink>
            <HoveredLink href="#">Team</HoveredLink>
            <HoveredLink href="#">Enterprise</HoveredLink>
          </div>
        </MenuItem>
      </Menu>
    </div>
  );
}

