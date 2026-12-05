'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import PhoneCallLink from '../PhoneCallLink';

const navigation = [
	{ label: 'Home', href: '/' },
	{ label: 'About Us', href: '/about-us' },
	{ label: 'Services', href: '/services' },
	{ label: 'Industries', href: '/#industries' },
	{ label: 'Projects', href: '/#projects' },
	{ label: 'Contact', href: '/contact-us' },
];

const MainNav = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const closeMenu = () => setMenuOpen(false);

	return (
		<div className='primary-navigation'>
			<Link
				className='site-branding'
				href='/'
				aria-label='Shree Security Camera home'
				onClick={closeMenu}>
				<Image
					className='logo-img'
					width={220}
					height={72}
					src='/images/logo-white.png'
					alt='Shree Security Camera'
				/>
			</Link>

			<button
				className='mobile-menu-toggle'
				type='button'
				aria-expanded={menuOpen}
				aria-controls='primary-menu'
				aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
				onClick={() => setMenuOpen((isOpen) => !isOpen)}>
				<span />
				<span />
				<span />
			</button>

			<nav
				id='primary-menu'
				className={`primary-menu${menuOpen ? ' is-open' : ''}`}
				aria-label='Main navigation'>
				{navigation.map((item) => (
					<Link key={item.label} href={item.href} onClick={closeMenu}>
						{item.label}
					</Link>
				))}
				<div className='mobile-nav-actions'>
					<PhoneCallLink className='mobile-nav-phone'>
						<FaPhoneAlt aria-hidden='true' /> +91 9015704448
					</PhoneCallLink>
					<a
						className='mobile-nav-whatsapp'
						href='https://wa.me/919015704448'
						target='_blank'
						rel='noopener noreferrer'>
						<FaWhatsapp aria-hidden='true' /> WhatsApp us
					</a>
				</div>
			</nav>

			<div className='header-actions'>
				<PhoneCallLink className='header-phone'>
					<FaPhoneAlt aria-hidden='true' />
					<span>+91 9015704448</span>
				</PhoneCallLink>
				<a
					className='header-whatsapp'
					href='https://wa.me/919015704448'
					target='_blank'
					rel='noopener noreferrer'
					aria-label='Chat with Shree Security Camera on WhatsApp'>
					<FaWhatsapp aria-hidden='true' />
				</a>
				<Link className='header-quote-button' href='/#contact-form'>
					Get Free Quote
				</Link>
			</div>
		</div>
	);
};

export default MainNav;
