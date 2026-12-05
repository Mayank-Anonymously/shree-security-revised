import Link from 'next/link';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import Screen from '../../../components/common/Screen';
import LeadForm from '../../../components/common/LeadForm';
import PhoneCallLink from '../../../components/common/PhoneCallLink';
import JsonFile from '../../../utils/servicesJson/file.json';

const serviceCities = ['Delhi', 'Noida', 'Gurgaon', 'Faridabad'];

export async function generateStaticParams() {
	return JsonFile.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const service = JsonFile.find((item) => item.slug === slug);

	if (!service) {
		return {};
	}

	const title = `${service.title} in Delhi NCR`;
	const description = `${service.summary} Discuss options for your residential or commercial property across Delhi NCR.`;

	return {
		title,
		description,
		keywords: [
			`${service.title} in Delhi`,
			`${service.title} in Noida`,
			`${service.title} in Gurgaon`,
			`${service.title} in Faridabad`,
			'security camera services Delhi NCR',
			'Shree Security Camera',
		],
		alternates: {
			canonical: `https://www.shreesecuritycamera.com/services/${service.slug}`,
		},
		openGraph: {
			title,
			description,
			url: `https://www.shreesecuritycamera.com/services/${service.slug}`,
			siteName: 'Shree Security Camera',
		},
	};
}

export default async function ServiceDetailPage({ params }) {
	const { slug } = await params;
	const service = JsonFile.find((item) => item.slug === slug);

	if (!service) {
		notFound();
	}

	const faqs = service.faqs;

	const schema = [
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			name: `${service.title} in Delhi NCR`,
			serviceType: service.title,
			provider: {
				'@type': 'Organization',
				name: 'Shree Security Camera',
				url: 'https://www.shreesecuritycamera.com',
			},
			areaServed: serviceCities,
			description: `${service.summary} Discuss options for residential and commercial properties across Delhi NCR.`,
			url: `https://www.shreesecuritycamera.com/services/${service.slug}`,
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

	return (
		<Screen>
			<div className='page-content'>
				<section className='service_details py-5'>
					<div className='container'>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<nav
									aria-label='breadcrumb'
									className='mb-3'>
									<ol className='breadcrumb'>
										<li className='breadcrumb-item'>
											<Link
												href='/'
												className='text-decoration-none'>
												Home
											</Link>
										</li>
										<li className='breadcrumb-item'>
											<Link
												href='/services'
												className='text-decoration-none'>
												Services
											</Link>
										</li>
										<li
											className='breadcrumb-item active'
											aria-current='page'>
											{service.title}
										</li>
									</ol>
								</nav>

								<h1 className='mb-3'>
									{service.title} in Delhi NCR
								</h1>
								<p className='lead text-muted'>
									{service.summary} Our team can discuss suitable options for
									your property across Delhi NCR.
								</p>

								<div
									className='service-content mt-4'
									dangerouslySetInnerHTML={{ __html: service.content }}
								/>

								<div className='mt-5 p-4 rounded-4 bg-light'>
									<h2 className='h4 mb-3'>Serving these key areas</h2>
									<div className='d-flex flex-wrap gap-2'>
										{serviceCities.map((city) => (
											<Link
												key={city}
												href={`/services/${city.toLowerCase()}`}
												className='btn btn-outline-primary rounded-pill text-decoration-none'>
												{city}
											</Link>
										))}
									</div>
								</div>

								<div className='mt-5'>
									<h2 className='mb-3'>
										Plan the right setup for your property
									</h2>
									<p className='text-muted'>
										Recommendations depend on the property layout, how the
										space is used and the equipment selected. Share your
										requirements with us to discuss suitable options, expected
										installation scope and any compatibility questions before
										you decide.
									</p>
								</div>

								<div className='mt-5'>
									<h2 className='mb-3'>Frequently asked questions</h2>
									<div
										className='accordion'
										id={`faq-${service.slug}`}>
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
														data-bs-target={`#faq-${service.slug}-${index}`}
														aria-expanded='false'
														aria-controls={`faq-${service.slug}-${index}`}>
														{faq.question}
													</button>
												</h3>
												<div
													id={`faq-${service.slug}-${index}`}
													className='accordion-collapse collapse'
													aria-labelledby={`faq-heading-${index}`}
													data-bs-parent={`#faq-${service.slug}`}>
													<div className='accordion-body text-muted'>
														{faq.answer}
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>

							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h2 className='h4 mb-3'>Need help choosing a system?</h2>
									<p className='text-muted mb-3'>
										Call us to discuss your property, requirements and the
										availability of a site visit.
									</p>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='mb-3'>support@shreesecuritycamera.com</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Request consultation
									</Link>
								</aside>
								<div className='mt-4'>
									<LeadForm
										title='Discuss your requirements'
										subtitle='Share your city, service and property details so our team can follow up with suitable next steps.'
									/>
								</div>
							</div>
						</div>
					</div>
				</section>

				<Script
					id='service-schema'
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			</div>
		</Screen>
	);
}
