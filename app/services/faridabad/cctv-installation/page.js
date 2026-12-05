import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'CCTV Camera Installation in Faridabad | Security Systems',
	description:
		'Professional CCTV camera installation in Faridabad for residences, offices, schools, commercial properties, and industrial sites. Contact us to discuss coverage and system options.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/faridabad/cctv-installation',
	},
	openGraph: {
		title: 'CCTV Camera Installation in Faridabad',
		description:
			'Need CCTV installation in Faridabad? We install smart security systems for homes and business properties.',
		url: 'https://www.shreesecuritycamera.com/services/faridabad/cctv-installation',
	},
};

export default function FaridabadCctvPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Faridabad CCTV Services
								</p>
								<h1 className='mb-3'>CCTV Installation in Faridabad</h1>
								<p className='lead text-muted'>
									We help homes, businesses and institutions in Faridabad plan
									CCTV coverage around their property, priority areas and
									recording requirements.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Request quote
									</Link>
									<Link
										href='/services/faridabad'
										className='btn btn-outline-primary text-decoration-none'>
										View Faridabad services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4 mt-4'>
							<div className='col-lg-8'>
								<h2>Plan a CCTV system for your property</h2>
								<ul>
									<li>Identify entrances and other areas that need coverage</li>
									<li>Discuss cabling and equipment options for the site</li>
									<li>Compare recording and remote viewing options by system</li>
									<li>Confirm the installation scope and quote after a site review</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Plan your installation</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss camera coverage, recording and installation for your property.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Get consultation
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
