import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import PhoneCallLink from './PhoneCallLink';

const serviceLinks = [
	['CCTV Camera Installation', '/services/cctv-installation'],
	['Biometric Attendance', '/services/biometric-machine'],
	['Access Control Systems', '/services/access-control-system'],
	['Electronic Door Locks', '/services/electronic-door-lock'],
	['Video Door Phones', '/services/video-door-phone'],
	['Security & Fire Alarms', '/services/security-alarm-panel'],
];

const cityLinks = [
	['Delhi', '/services/delhi'],
	['Noida', '/services/noida'],
	['Gurgaon', '/services/gurgaon'],
	['Faridabad', '/services/faridabad'],
];

const Footer = () => (
	<footer className='site-footer premium-footer'>
		<div className='container'>
			<div className='footer-grid'>
				<div className='footer-brand-column'>
					<Link href='/' aria-label='Shree Security Camera home'>
						<Image
							src='/images/logo-white.png'
							alt='Shree Security Camera'
							width={220}
							height={72}
							className='footer-logo'
						/>
					</Link>
					<p>
						CCTV, access control and electronic security solutions for homes
						and businesses across Delhi NCR.
					</p>
					<a
						className='footer-whatsapp'
						href='https://wa.me/919015704448'
						target='_blank'
						rel='noopener noreferrer'>
						<FaWhatsapp aria-hidden='true' /> Chat on WhatsApp
					</a>
				</div>

				<div className='footer-link-column'>
					<h2>Explore</h2>
					<ul>
						<li><Link href='/'>Home</Link></li>
						<li><Link href='/about-us'>About Us</Link></li>
						<li><Link href='/services'>All Services</Link></li>
						<li><Link href='/contact-us'>Contact</Link></li>
						<li><Link href='/privacy-policy'>Privacy Policy</Link></li>
						<li><Link href='/terms-and-conditions'>Terms &amp; Conditions</Link></li>
					</ul>
				</div>

				<div className='footer-link-column'>
					<h2>Solutions &amp; areas</h2>
					<ul>
						{serviceLinks.map(([label, href]) => (
							<li key={label}><Link href={href}>{label}</Link></li>
						))}
						{cityLinks.map(([label, href]) => (
							<li key={label}><Link href={href}>{label} service area</Link></li>
						))}
					</ul>
				</div>

				<div className='footer-contact-column'>
					<h2>Talk to our team</h2>
					<address>
						A-146, Top Floor, Veer Savarkar Block, Block S1, Shakarpur,
						Delhi, 110092, India
					</address>
					<p><PhoneCallLink>+91 9015704448</PhoneCallLink></p>
					<p><a href='mailto:support@shreesecuritycamera.com'>support@shreesecuritycamera.com</a></p>
					<p className='footer-coverage'>Delhi · Noida · Gurgaon · Faridabad</p>
				</div>
			</div>
			<div className='footer-bottom'>
				<p>© 2026 Shree Security Camera. All rights reserved.</p>
				<p>Security solutions for homes and businesses in Delhi NCR.</p>
			</div>
		</div>
	</footer>
);

export default Footer;
