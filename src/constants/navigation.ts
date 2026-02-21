// export interface NavLink {
//     href: string;
//     label: string;
// }

// export const NAVIGATION_LINKS: NavLink[] = [
//     { href: "/", label: "Home" },
//     { href: "/features", label: "Features" },
//     { href: "/pricing", label: "Pricing" },
//     { href: "/about", label: "About" },
// ];


import FeaturesIcon from "@/components/icons/FeaturesIcon";
import { Home, Info, DollarSign } from "lucide-react";

export interface NavLink {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

export const NAVIGATION_LINKS: NavLink[] = [
    { href: "/", label: "Home", icon: Home },
    { href: "/features", label: "Features", icon: FeaturesIcon },
    { href: "/pricing", label: "Pricing", icon: DollarSign },
    { href: "/about", label: "About", icon: Info },
];
