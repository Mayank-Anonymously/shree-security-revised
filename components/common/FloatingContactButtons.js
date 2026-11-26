'use client';

import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import PhoneCallLink from './PhoneCallLink';

const FloatingContactButtons = () => {
	const phoneNumber = '919015704448';
	const whatsappUrl = `https://wa.me/${phoneNumber}`;

	return (
		<>
			<div
				className='contact-actions-spacer'
				aria-hidden='true'
			/>
			<div className='floating-contact-container'>
				<a
					href={whatsappUrl}
					className='floating-btn whatsapp-btn'
					aria-label='Chat on WhatsApp'
					target='_blank'
					rel='noopener noreferrer'
					onClick={() => {
						if (typeof window.gtag === 'function') {
							window.gtag('event', 'conversion', {
								send_to: 'AW-16712967012/Jtl3CIL-rr8dEOTGrqE-',
							});
						}
					}}>
					<FaWhatsapp size={24} />
					<span>WhatsApp</span>
				</a>
				<PhoneCallLink
					className='floating-btn call-btn'
					aria-label='Call Shree Security Camera at +91 9015704448'>
					<FaPhoneAlt size={20} />
					<span>Call Now</span>
					<span className='call-number'>+91 9015704448</span>
				</PhoneCallLink>
			</div>
		</>
	);
};

export default FloatingContactButtons;
