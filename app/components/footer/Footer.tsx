"use client";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa";

interface FooterProps {
  title: string;
  links: string[];
}

const learnMoreLinks = [
  "Plans and pricing",
  "Tips and tricks",
  "Free Images",
  "License information",
  "Legal / Privacy",
];

const companyLinks = ["About Us", "Press", "Careers", "Affiliates"];
const supportLinks = ["Contact Us", "FAQ", "Site Map"];

const socialLinks = [
  { href: "https://www.facebook.com", icon: FaFacebookF },
  { href: "https://www.twitter.com", icon: FaTwitter },
  { href: "https://www.instagram.com", icon: FaInstagram },
  { href: "https://www.youtube.com", icon: FaYoutube },
  { href: "https://www.pinterest.com", icon: FaPinterestP },
  { href: "https://www.linkedin.com", icon: FaLinkedinIn },
];

const FooterSection = ({ title, links }: FooterProps) => (
  <div>
    <h3 className="text-[22px] font-bold text-white uppercase mb-3">{title}</h3>
    <ul className="space-y-2">
      {links.map((item) => (
        <li key={item}>
          <a
            href="#"
            className="text-sm text-footer hover:text-white transition"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-black pt-12">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className=" h-[80px] col-span-2 md:col-span-1  flex justify-center md:justify-start mb-6 md:mb-0">
            <img
              src="/logo.png"
              alt="Logo"
              className=" h-full max-w-[130px] brightness-0 invert"
            />
          </div>

       
          <div>
            <FooterSection title="Learn More" links={learnMoreLinks} />
          </div>


          <div>
            <FooterSection title="Company" links={companyLinks} />
          </div>

     
          <div>
            <h3 className="text-[22px] font-bold text-white uppercase mb-3">
              Support
            </h3>

            <a
              href="callto:+977123456"
              className="text-white text-lg pl-10 relative block mb-4"
            >
              +977 123456
              <span className="absolute left-0 top-0 w-6 h-6 bg-[url('/contact.svg')] bg-no-repeat bg-contain"></span>
            </a>

            <ul className="space-y-2">
              {supportLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-footer hover:text-white transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Socials */}
        <div className="center-flex gap-8 mt-20">
          {socialLinks.map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-footer hover:text-white transition text-lg"
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-center text-lg text-footer opacity-80 mt-4 pb-6">
          © 2020 NoPhoto Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
