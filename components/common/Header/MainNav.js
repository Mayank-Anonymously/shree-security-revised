'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaPhoneAlt } from 'react-icons/fa';
import PhoneCallLink from '../PhoneCallLink';

const MainNav = () => {
	const [menuOpen, setMenuOpen] = useState(false);

	const closeMenu = () => setMenuOpen(false);

	return (
		<div className='primary-navigation'>
			<Link className='site-branding' href='/' aria-label='Shree Security Camera home' onClick={closeMenu}>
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
				<Link href='/' onClick={closeMenu}>Home</Link>
				<Link href='/about-us' onClick={closeMenu}>About</Link>
				<Link href='/services' onClick={closeMenu}>Services</Link>
				<div className='nav-dropdown'>
					<span className='nav-dropdown-label'>Areas served</span>
					<div className='nav-dropdown-menu'>
						<Link href='/services/delhi' onClick={closeMenu}>Delhi</Link>
						<Link href='/services/noida' onClick={closeMenu}>Noida</Link>
						<Link href='/services/gurgaon' onClick={closeMenu}>Gurgaon</Link>
						<Link href='/services/faridabad' onClick={closeMenu}>Faridabad</Link>
					</div>
				</div>
				<Link href='/contact-us' onClick={closeMenu}>Contact</Link>
			</nav>
			<PhoneCallLink className='header-call-button'>
				<FaPhoneAlt aria-hidden='true' /> Call us
			</PhoneCallLink>
		</div>
	);
};

export default MainNav;
