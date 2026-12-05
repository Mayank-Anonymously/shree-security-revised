'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import MainNav from './Header/MainNav';

const Header = () => {
	const pathname = usePathname();
	const isHome = pathname === '/';
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const updateScrollState = () => setIsScrolled(window.scrollY > 32);
		updateScrollState();
		window.addEventListener('scroll', updateScrollState, { passive: true });

		return () => window.removeEventListener('scroll', updateScrollState);
	}, []);

	return (
		<header
			className={`site-header ${isHome ? 'is-home' : 'is-interior'}${isScrolled ? ' is-scrolled' : ''}`}>
			<div className='container'>
				<MainNav />
			</div>
		</header>
	);
};

export default Header;
