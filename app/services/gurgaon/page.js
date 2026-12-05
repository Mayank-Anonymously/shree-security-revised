import Link from 'next/link';
import Script from 'next/script';
import Screen from '../../../components/common/Screen';
import PhoneCallLink from '../../../components/common/PhoneCallLink';
import JsonFile from '../../../utils/servicesJson/file.json';

export const metadata = {
	title: 'Security Services in Gurgaon | CCTV Installation & Access Control',
	description:
		'Trusted CCTV installation, biometric systems, video door phones, and security alarms in Gurgaon for residential and commercial properties.',
	alternates: {
		canonical: 'https://www.shreesecuritycamera.com/services/gurgaon',
	},
	openGraph: {
		title: 'Security Services in Gurgaon',
		description:
			'Secure offices, homes, and commercial spaces in Gurgaon with smart surveillance and access control systems.',
		url: 'https://www.shreesecuritycamera.com/services/gurgaon',
	},
};

const faqs = [
	{
		question:
			'Do you provide CCTV installation in Gurgaon for apartments and villas?',
		answer:
			'Yes. We install CCTV systems for apartments, villas, offices, retail spaces, factories, and commercial buildings across Gurgaon, including sectors and residential societies.',
	},
	{
		question:
			'Can you install biometric and access control systems in Gurgaon offices?',
		answer:
			'Absolutely. We provide biometric attendance systems, RFID access control, and secure entry management solutions for office campuses, warehouses, and commercial properties.',
	},
	{
		question:
			'Do you offer alarm systems and fire safety integration in Gurgaon?',
		answer:
			'We can discuss intrusion alarm panels and suitable sensor options. Fire detection is a separate system; compatibility and requirements depend on the property and applicable safety rules.',
	},
	{
		question: 'How long does security system installation take in Gurgaon?',
		answer:
			'Timing depends on the property layout, cabling, selected equipment, and site access. We can discuss an estimated schedule after reviewing your requirements.',
	},
];

const schema = [
	{
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Security installation services in Gurgaon',
		description:
			'Security services in Gurgaon including CCTV camera installation, access control, biometric systems, video door phones, and alarm systems.',
		serviceType: 'CCTV, access control, biometric, video door phone, and alarm installation',
		provider: {
			'@type': 'Organization',
			name: 'Shree Security Camera',
		},
		url: 'https://www.shreesecuritycamera.com',
		areaServed: ['Gurgaon', 'Delhi NCR', 'Noida', 'Faridabad'],
	},
	{
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer,
			},
		})),
	},
];

export default function GurgaonServicePage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Gurgaon Security Services
								</p>
								<h1 className='mb-3'>Advanced Security Systems in Gurgaon</h1>
								<p className='lead text-muted'>
									Explore CCTV, access, entry and alarm options for apartments,
									offices, shops, schools and commercial properties in Gurgaon.
									Your layout, entry points and operating routines help determine
									which setup is appropriate.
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

						<div className='row g-4 mt-2'>
							{JsonFile.map((service) => (
								<div
									className='col-md-6 col-lg-4'
									key={service.slug}>
									<div className='card h-100 shadow-sm border-0'>
										<div className='card-body p-4'>
											<h2 className='h5 mb-3'>{service.title}</h2>
											<p className='text-muted mb-3'>
												{service.summary}
											</p>
											<Link
												href={`/services/${service.slug}`}
												className='btn btn-primary text-decoration-none'>
												Learn more
											</Link>
										</div>
									</div>
								</div>
							))}
						</div>

						<div className='row mt-5'>
							<div className='col-lg-12'>
								<div className='bg-light rounded-4 p-4 p-lg-5'>
									<h2 className='mb-3'>
										Plan security for the way your Gurgaon property is used
									</h2>
									<p className='text-muted'>
										Shared entrances, office access, loading areas and customer
										spaces call for different security considerations. Start by
										identifying the areas that need visibility or controlled
										entry and any existing equipment that a new system may need
										to work with.
									</p>
									<p className='text-muted mb-0'>
										Our team can use those details to discuss suitable options
										and the scope of installation for your site.
									</p>
								</div>
							</div>
						</div>

						<div className='row mt-5'>
							<div className='col-lg-12'>
								<h2 className='mb-4'>
									Security solutions we install in Gurgaon
								</h2>
								<div className='row g-4'>
									{[
										'CCTV camera installation for homes, offices, societies, and retail spaces',
										'Biometric attendance and access control systems for staff and visitor management',
										'Video door phones for gated communities, office entrances, and residential villas',
										'Security alarm panels, intrusion detection, and commercial protection systems',
									].map((item) => (
										<div
											className='col-md-6 col-lg-3'
											key={item}>
											<div className='card h-100 border-0 shadow-sm'>
												<div className='card-body p-4'>
													<p className='mb-0 text-muted'>{item}</p>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>

						<div className='row mt-5'>
							<div className='col-lg-10 mx-auto'>
								<div className='bg-white border rounded-4 p-4 shadow-sm'>
									<h2 className='mb-4'>Frequently asked questions</h2>
									<div
										className='accordion'
										id='gurgaon-faq'>
										{faqs.map((faq, index) => (
											<div
												className='accordion-item'
												key={faq.question}>
												<h3
													className='accordion-header'
													id={`faq-heading-${index}`}>
													<button
														className='accordion-button collapsed'
														type='button'
														data-bs-toggle='collapse'
														data-bs-target={`#faq-${index}`}
														aria-expanded='false'
														aria-controls={`faq-${index}`}>
														{faq.question}
													</button>
												</h3>
												<div
													id={`faq-${index}`}
													className='accordion-collapse collapse'
													aria-labelledby={`faq-heading-${index}`}
													data-bs-parent='#gurgaon-faq'>
													<div className='accordion-body text-muted'>
														{faq.answer}
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<Script
					id='gurgaon-schema'
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			</div>
		</Screen>
	);
}
