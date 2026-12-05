import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'CCTV Installation in Gurgaon | Security Camera System Installer',
	description:
		'Plan CCTV installation in Gurgaon for homes, offices, shops, apartments and warehouses. Discuss camera coverage, recording and suitable equipment for your site.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/gurgaon/cctv-installation',
	},
	openGraph: {
		title: 'CCTV Installation in Gurgaon',
		description:
			'Trusted CCTV camera installation services in Gurgaon for homes, offices, and business properties.',
		url: 'https://www.shreesecuritycamera.com/services/gurgaon/cctv-installation',
	},
};

export default function GurgaonCctvPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Gurgaon CCTV Services
								</p>
								<h1 className='mb-3'>CCTV Installation in Gurgaon</h1>
								<p className='lead text-muted'>
									Plan CCTV coverage for homes, offices, shops, apartments and
									warehouses in Gurgaon. Camera positions, recording and
									equipment choices depend on your property and priorities.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Get quote
									</Link>
									<Link
										href='/services/gurgaon'
										className='btn btn-outline-primary text-decoration-none'>
										Explore Gurgaon services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Plan your CCTV coverage</h2>
								<ul>
									<li>Identify entrances, shared areas and activity zones</li>
									<li>Consider indoor or outdoor mounting and available lighting</li>
									<li>Discuss cabling, recording and storage requirements</li>
									<li>Ask whether remote viewing is supported by the selected system</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Book a visit</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss CCTV coverage and recording options for your site.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Talk to our team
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
