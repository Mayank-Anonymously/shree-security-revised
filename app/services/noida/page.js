import Link from 'next/link';
import Script from 'next/script';
import Screen from '../../../components/common/Screen';
import PhoneCallLink from '../../../components/common/PhoneCallLink';
import JsonFile from '../../../utils/servicesJson/file.json';

export const metadata = {
	title: 'Security Services in Noida | CCTV, Alarm & Access Control',
	description:
		'Professional CCTV installation, access control, biometric systems, and security alarm solutions in Noida for homes and businesses.',
	alternates: {
		canonical: 'https://www.shreesecuritycamera.com/services/noida',
	},
	openGraph: {
		title: 'Security Services in Noida',
		description:
			'Secure homes, offices, schools, and commercial spaces in Noida with trusted CCTV and access control solutions.',
		url: 'https://www.shreesecuritycamera.com/services/noida',
	},
};

const faqs = [
	{
		question: 'What security systems do you install in Noida?',
		answer:
			'We install CCTV surveillance systems, biometric access control, electronic door locks, video door phones, and alarm panels for homes, offices, and commercial properties.',
	},
	{
		question:
			'Do you provide CCTV installation for residential societies in Noida?',
		answer:
			'Yes. We work with apartments, villas, societies, commercial spaces, and office buildings to create tailored camera layouts and access coverage.',
	},
	{
		question:
			'Can you install biometric access control for offices and schools?',
		answer:
			'Yes. We provide biometric attendance systems and access control devices for office staff, schools, factories, and institutional buildings.',
	},
	{
		question: 'How long does a security installation take in Noida?',
		answer:
			'Timing depends on the property layout, cabling, selected equipment, and site access. We can discuss an estimated schedule after reviewing your requirements.',
	},
];

const schema = [
	{
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Security installation services in Noida',
		description:
			'Security installation services in Noida including CCTV systems, biometric access control, video door phones, and alarm solutions.',
		serviceType: 'CCTV, access control, biometric, video door phone, and alarm installation',
		provider: {
			'@type': 'Organization',
			name: 'Shree Security Camera',
		},
		url: 'https://www.shreesecuritycamera.com',
		areaServed: ['Noida', 'Delhi NCR'],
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

export default function NoidaServicePage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Noida Security Services
								</p>
								<h1 className='mb-3'>
									CCTV, Alarm & Access Control Solutions in Noida
								</h1>
								<p className='lead text-muted'>
									Compare CCTV, access, entry and alarm options for homes,
									offices, societies, schools and shops in Noida. We can help
									you consider coverage, entrances and daily use when discussing
									a suitable setup.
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
										Choose systems around the needs of your Noida property
									</h2>
									<p className='text-muted'>
										Apartment entrances, office floors, retail counters and
										industrial spaces have different coverage and access needs.
										Consider which areas need visibility, who should manage
										entry, and how any system will be used day to day.
									</p>
									<p className='text-muted mb-0'>
										We can discuss these requirements with you and explain
										relevant equipment and installation choices for your
										property.
									</p>
								</div>
							</div>
						</div>

						<div className='row mt-5'>
							<div className='col-lg-12'>
								<h2 className='mb-4'>Popular systems for Noida</h2>
								<div className='row g-4'>
									{[
										'CCTV installation for homes, shops, offices, and commercial complexes',
										'Biometric access control and attendance systems for offices and institutions',
										'Electronic door locks for residential and office entry points',
										'Video door phones and alarm systems for better gate and visitor management',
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
										id='noida-faq'>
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
													data-bs-parent='#noida-faq'>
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
					id='noida-schema'
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			</div>
		</Screen>
	);
}
