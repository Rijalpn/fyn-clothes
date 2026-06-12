import Image from "next/image";
import { MessageCircle, ShoppingBag } from "lucide-react";

function InstagramIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/fyn-logo.jpg"
                alt="FYN"
                width={36}
                height={36}
                className="rounded-full object-cover ring-1 ring-white/10"
              />
              <span className="font-heading text-xl tracking-wider text-white">
                FYN CLOTHES
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Premium sablon streetwear. Bold designs, quality prints, built for
              those who dare to stand out.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {["Home", "Products", "About", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-gray-500 transition-colors hover:text-white"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
              Connect
            </h4>
            <div className="flex gap-4">
              <a
                href="https://wa.me/6285156057405"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-green-500 hover:text-green-500 hover:bg-green-500/10"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://s.shopee.co.id/AUrZr4vrKz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-500 hover:text-orange-500 hover:bg-orange-500/10"
                aria-label="Shopee"
              >
                <ShoppingBag size={18} />
              </a>
              <a
                href="https://www.instagram.com/fynclothes"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-purple-500 hover:text-purple-500 hover:bg-purple-500/10"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} FYN Clothes. All rights reserved.
          </p>
          <p className="text-xs text-gray-700 tracking-widest uppercase">
            For Your Needs
          </p>
        </div>
      </div>
    </footer>
  );
}
