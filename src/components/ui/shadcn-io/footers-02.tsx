"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

const LINKS = [
  {
    title: "Company",
    items: [
      { title: "About Us", href: "#" },
      { title: "Careers", href: "#" },
      { title: "Premium Tools", href: "#" },
      { title: "Blogs", href: "#" },
    ],
  },
  {
    title: "Pages",
    items: [
      { title: "Login", href: "#" },
      { title: "Register", href: "#" },
      { title: "Add List", href: "#" },
      { title: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    items: [
      { title: "Terms", href: "#" },
      { title: "Privacy", href: "#" },
      { title: "Teams", href: "#" },
      { title: "About Us", href: "#" },
    ],
  },
]
const SOCIAL_LINKS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]
const YEAR = new Date().getFullYear()
export default function Footers02() {
  return (
    <footer className="bg-gradient-to-b from-slate-50 to-white border-t border-slate-200 dark:bg-none dark:bg-black dark:border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="mb-6">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
                  Creative Tim
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed max-w-sm dark:text-slate-400">
                  Building exceptional digital experiences with premium design and cutting-edge technology.
                </p>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <span>123 Gurgaon Street, Subhash Chaowk</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <Phone className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <span>+91 000 000-0000</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <span>hello@creativetim.com</span>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 shadow-sm hover:shadow-md dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-6 sm:gap-8">
                {LINKS.map(({ title, items }) => (
                  <div key={title}>
                    <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4 dark:text-slate-100">
                      {title}
                    </h4>
                    <ul className="space-y-3">
                      {items.map(({ title, href }) => (
                        <li key={title}>
                          <a
                            href={href}
                            className="text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200 inline-block hover:translate-x-1 transform dark:text-slate-400 dark:hover:text-slate-100"
                          >
                            {title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3">
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4 dark:text-slate-100">
                Newsletter
              </h4>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed dark:text-slate-400">
                Get exclusive deals and be the first to know about fresh sales.
              </p>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="email" className="sr-only">
                    Email Address
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    placeholder="your@email.com"
                    className="bg-white border-slate-200 focus:border-slate-900 focus:ring-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-white dark:focus:border-slate-100 dark:focus:ring-slate-100"
                  />
                </div>
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-md hover:shadow-lg transition-all duration-300 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                  Subscribe
                </Button>
                <div className="flex items-start gap-2">
                  <Checkbox id="terms" className="mt-0.5" />
                  <Label
                    htmlFor="terms"
                    className="text-xs text-slate-600 leading-relaxed cursor-pointer dark:text-slate-400"
                  >
                    I agree to the{" "}
                    <a href="#" className="text-slate-900 hover:underline font-medium dark:text-slate-100">
                      terms and conditions
                    </a>
                  </Label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 py-6 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-600 text-center sm:text-left dark:text-slate-400">
              © {YEAR} Creative Tim. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-slate-100">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-slate-100">
                Terms of Service
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-slate-100">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}