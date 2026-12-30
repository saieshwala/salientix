import { Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { InstagramIcon, LinkedInIcon } from "@/components/Icon";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { Logo } from "@/components/ui/Logo";
import { sectors } from "@/data/sectors";
import { locationLine, navigation, siteConfig, whatsappUrl } from "@/data/siteConfig";

const linkClass =
  "inline-flex min-h-11 items-center gap-2.5 text-haze transition-colors hover:text-mist";

export function Footer() {
  return (
    <footer className="border-t border-haze/12 bg-ink-950 pb-24 text-mist md:pb-0">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-haze">
            Intelligent systems that reduce manual work, organise operations and help
            organisations grow.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-lg">Explore</h2>
          <ul className="mt-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg">Sectors</h2>
          <ul className="mt-2">
            {sectors.map((sector) => (
              <li key={sector.id}>
                <Link href="/#sectors" className={linkClass}>
                  {sector.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg">Reach us</h2>
          <ul className="mt-2">
            <li>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                <Mail aria-hidden className="size-4.5 shrink-0" />
                {siteConfig.email}
              </a>
            </li>
            {whatsappUrl && (
              <li>
                <a href={whatsappUrl} className={linkClass}>
                  <MessageCircle aria-hidden className="size-4.5 shrink-0" />
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <a href={siteConfig.social.instagram.url} rel="me noopener" className={linkClass}>
                <InstagramIcon className="size-4.5 shrink-0" />
                {siteConfig.social.instagram.label}
              </a>
            </li>
            <li>
              <a href={siteConfig.social.linkedin.url} rel="me noopener" className={linkClass}>
                <LinkedInIcon className="size-4.5 shrink-0" />
                {siteConfig.social.linkedin.label}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2.5 text-haze">
              <MapPin aria-hidden className="size-4.5 shrink-0" />
              {locationLine}
            </li>
          </ul>
          <EnquiryLink variant="outline" className="mt-4">
            Start a conversation
          </EnquiryLink>
        </div>
      </div>

      <div className="border-t border-haze/12">
        <div className="shell flex flex-col gap-x-8 py-5 text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear builtIn={new Date().getFullYear()} /> {siteConfig.name}. All rights
            reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
