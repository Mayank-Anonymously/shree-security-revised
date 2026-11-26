'use client';

const phoneCallUrl = 'tel:+919015704448';
const conversionSendTo = 'AW-16712967012/Jtl3CIL-rr8dEOTGrqE-';

const PhoneCallLink = ({ children, ...props }) => {
	const handleClick = (event) => {
		if (typeof window.gtag !== 'function') {
			return;
		}

		event.preventDefault();
		let hasNavigated = false;
		const openDialer = () => {
			if (hasNavigated) {
				return;
			}
			hasNavigated = true;
			window.location.href = phoneCallUrl;
		};

		window.gtag('event', 'conversion', {
			send_to: conversionSendTo,
			event_callback: openDialer,
			event_timeout: 1000,
		});
		window.setTimeout(openDialer, 1200);
	};

	return (
		<a
			href={phoneCallUrl}
			onClick={handleClick}
			{...props}>
			{children}
		</a>
	);
};

export default PhoneCallLink;
