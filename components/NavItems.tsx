'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Companions', href: '/companions' },
    { label: 'My Journey', href: '/my-journey' },
];

export default function NavItems() {
    const pathname = usePathname();

    return (
        <nav className="flex items-center gap-6">
            {navItems.map(({label, href}) => (
                <Link
                    key={label}
                    href={href}
                    className={pathname === href
                        ? 'text-blue-600 font-bold'
                        : 'text-black'
                    }
                >
                    {label}
                </Link>
            ))}
        </nav>
    );
}