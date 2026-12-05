import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'Commercial CCTV in Noida | Office, Retail & Business Security',
	description:
		'Plan commercial CCTV coverage in Noida for offices, retail spaces, schools and warehouses. Discuss camera placement, recording and installation options for your site.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/noida/commercial-cctv',
	},
	openGraph: {
		title: 'Commercial CCTV in Noida',
		description:
			'Secure your office, shop, or commercial space with professional CCTV installation in Noida.',
		url: 'https://www.shreesecuritycamera.com/services/noida/commercial-cctv',
	},
};

export default function NoidaCommercialCctvPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Commercial Security Noida
								</p>
								<h1 className='mb-3'>Commercial CCTV in Noida</h1>
								<p className='lead text-muted'>
									Plan camera coverage for offices, shops, warehouses and
									institutional properties in Noida. The layout, lighting,
									recording requirements and selected equipment shape the system.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Discuss business needs
									</Link>
									<Link
										href='/services/noida'
										className='btn btn-outline-primary text-decoration-none'>
										View Noida services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Plan coverage for your business</h2>
								<ul>
									<li>Identify entrances, counters, corridors and stock areas to cover</li>
									<li>Consider lighting, mounting locations and cabling routes</li>
									<li>Decide how long recordings should be retained</li>
									<li>Check whether remote viewing is needed and supported by the selected system</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Business consultation</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Share your site requirement and get a custom commercial
										security plan.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Get quote
									</Link>
								</aside>
							</div>
						</div>
					</div>
				</section>
			</div>
		</Screen>
	);
}
