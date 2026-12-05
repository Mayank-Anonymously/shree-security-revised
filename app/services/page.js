import Link from 'next/link';
import Screen from '../../components/common/Screen';
import PhoneCallLink from '../../components/common/PhoneCallLink';
import JsonFile from '../../utils/servicesJson/file.json';

export const metadata = {
	title: 'Security Services in Delhi NCR | CCTV, Access & Alarms',
	description:
		'Explore CCTV installation, electronic door locks, biometric systems, video door phones and security alarms for properties across Delhi NCR.',
	alternates: {
		canonical: 'https://www.shreesecuritycamera.com/services',
	},
	openGraph: {
		title: 'Security Camera & Access Control Services in Delhi NCR',
		description:
			'Compare security systems for homes, offices, schools, shops and other properties across Delhi NCR.',
		url: 'https://www.shreesecuritycamera.com/services',
	},
};

export default function ServicesPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='mb-2 text-uppercase text-primary fw-bold'>
									Security Services
								</p>
								<h1 className='mb-3'>
									Security Services Across Delhi NCR
								</h1>
								<p className='lead text-muted'>
									Compare CCTV, access, entry and alarm options for homes,
									workplaces and other properties. Each service page explains
									what to consider before choosing a system.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<PhoneCallLink className='btn btn-outline-primary text-decoration-none'>
										Call +91 9015704448
									</PhoneCallLink>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Request a consultation
									</Link>
								</div>
							</div>
						</div>

						<div className='row g-4'>
							{JsonFile.map((service) => (
								<div
									className='col-md-6 col-xl-4'
									key={service.slug}>
									<div className='card h-100 shadow-sm border-0'>
										<div className='card-body p-4'>
											<span className='badge bg-light text-dark mb-3'>
												Delhi NCR
											</span>
											<h2 className='h4 mb-3'>{service.title}</h2>
											<p className='text-muted mb-4'>
												{service.summary}
											</p>
											<Link
												href={`/services/${service.slug}`}
												className='btn btn-primary text-decoration-none'>
												View service
											</Link>
										</div>
									</div>
								</div>
							))}
						</div>

						<div className='row mt-5 pt-4'>
							<div className='col-lg-10 mx-auto'>
								<div className='bg-light rounded-4 p-4 p-lg-5'>
									<h2 className='mb-3'>How to get started</h2>
									<ul className='list-unstyled mb-0'>
										<li className='mb-2'>
											• Share your property type, location and security priorities
										</li>
										<li className='mb-2'>
											• Discuss equipment choices and site compatibility
										</li>
										<li className='mb-2'>
											• Review the proposed coverage and installation scope
										</li>
										<li>
											• Ask about a free site survey for your property
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</Screen>
	);
}
