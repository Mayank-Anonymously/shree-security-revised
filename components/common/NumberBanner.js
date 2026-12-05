import Link from 'next/link';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import PhoneCallLink from './PhoneCallLink';

const NumberBanner = () => {
	return (
		<section className='conversion-section' id='conversion-cta'>
			<div className='container'>
				<div className='conversion-content'>
					<p className='section-eyebrow'>Your next step starts here</p>
					<h2>Ready to Secure What Matters Most?</h2>
					<p>
						Get expert advice and a customized security solution for your
						property.
					</p>
					<div className='conversion-actions'>
						<PhoneCallLink className='site-button conversion-call'>
							<FaPhoneAlt aria-hidden='true' /> Call Now
						</PhoneCallLink>
						<a className='site-button conversion-whatsapp' href='https://wa.me/919015704448' target='_blank' rel='noopener noreferrer'>
							<FaWhatsapp aria-hidden='true' /> WhatsApp Us
						</a>
						<Link className='site-button conversion-quote' href='/#contact-form'>
							Get Free Quote
						</Link>
					</div>
					<p className='conversion-phone'>+91 9015704448</p>
				</div>
			</div>
		</section>
	);
};

export default NumberBanner;
