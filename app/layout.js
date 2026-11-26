import Script from 'next/script';
import { Geist, Geist_Mono } from 'next/font/google';
import FloatingContactButtons from '../components/common/FloatingContactButtons';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_ID || 'G-23SSMCFYMS';
const googleAdsId = process.env.NEXT_PUBLIC_GA_ADS_ID || 'AW-16712967012';
const gtmId = process.env.NEXT_PUBLIC_GTM_ID || '';

export const metadata = {
	metadataBase: new URL('https://www.shreesecuritycamera.com'),
	title: {
		default: 'Shree Security Camera | CCTV, Access Control & Security Systems',
		template: '%s | Shree Security Camera',
	},
	description:
		'Shree Security Camera provides CCTV camera installation, access control, burglar alarm systems, and smart security solutions across Delhi NCR.',
	keywords: [
		'Shree Security Camera',
		'CCTV installation Delhi NCR',
		'security camera system',
		'biometric access control',
		'video door phone',
		'commercial CCTV',
		'office security system',
		'home security installation',
	],
	alternates: {
		canonical: 'https://www.shreesecuritycamera.com',
	},
	openGraph: {
		title: 'Shree Security Camera | CCTV, Access Control & Security Systems',
		description:
			'Professional CCTV installation, access control, alarm systems, and security solutions for homes and businesses in Delhi NCR.',
		url: 'https://www.shreesecuritycamera.com',
		type: 'website',
		siteName: 'Shree Security Camera',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Shree Security Camera',
		description:
			'Professional CCTV, access control, and alarm system installation in Delhi NCR.',
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang='en'>
			<head>
				<link rel='preconnect' href='https://cdnjs.cloudflare.com' />
				<link
					href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
					rel='stylesheet'
				/>
				{gtmId ? (
					<Script
						strategy='afterInteractive'
						src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
					/>
				) : null}
				<Script
					strategy='afterInteractive'
					src='https://www.googletagmanager.com/gtm.js?id=GT-P366M2NQ'
				/>
				<Script
					strategy='afterInteractive'
					type='text/javascript'
					src='https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js'
				/>
				<Script
					strategy='afterInteractive'
					src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
				/>
				<Script
					strategy='afterInteractive'
					src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
				/>
				<Script
					id='gtag-initialize'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', '${gaMeasurementId}');
							gtag('config', '${googleAdsId}');
							gtag('config', '${googleAdsId}/Jtl3CIL-rr8dEOTGrqE-', {
								'phone_conversion_number': '9015704448'
							});`,
					}}
				/>
				<Script
					id='gtag-conversion'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `function gtag_report_conversion(url) {
							var callback = function () {
								if (typeof url !== 'undefined') {
									window.location = url;
								}
							};
							if (typeof window.gtag !== 'function') {
								if (typeof url !== 'undefined') {
									window.location = url;
								}
								return false;
							}
							window.gtag('event', 'conversion', {
								'send_to': '${googleAdsId}/Jtl3CIL-rr8dEOTGrqE-',
								'event_callback': callback
							});
							return false;
						}`,
					}}
				/>
				<Script
					id='clarity-init'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `(function(c,l,a,r,i,t,y){
							c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
							t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
							y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
						})(window, document, "clarity", "script", "yipyg348xe");`,
					}}
				/>
			</head>
			<body className={`${geistSans.variable} ${geistMono.variable}`}>
				{gtmId ? (
					<noscript>
						<iframe
							src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
							height='0'
							width='0'
							style={{ display: 'none', visibility: 'hidden' }}
						></iframe>
					</noscript>
				) : null}
				{children}
				<FloatingContactButtons />
			</body>
		</html>
	);
}
