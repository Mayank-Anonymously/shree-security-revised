import Link from 'next/link';

const packages = [
	{
		title: 'Home CCTV Kit',
		detail: '2–4 cameras',
		price: '₹12,499',
	},
	{
		title: 'Office CCTV Kit',
		detail: '4–8 cameras',
		price: '₹28,999',
	},
	{
		title: 'Biometric System',
		detail: 'Attendance + access control',
		price: '₹18,999',
	},
];

const PricingSection = () => (
	<section className='pricing-section' id='pricing'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>A starting point, not a one-size-fits-all quote</p>
				<h2>Clear starting prices. A setup tailored to you.</h2>
				<p>
					Final pricing depends on site conditions and the system selected.
					Discuss your requirements with our team for a customized quotation.
				</p>
			</div>
			<div className='pricing-grid'>
				{packages.map((item) => (
					<article className='pricing-card' key={item.title}>
						<p className='pricing-card-category'>Security package</p>
						<h3>{item.title}</h3>
						<p className='pricing-detail'>{item.detail}</p>
						<p className='pricing-amount'>
							<span>Starting at</span>
							<strong>{item.price}</strong>
						</p>
						<Link className='pricing-link' href='/#contact-form'>
							Request a quote <span aria-hidden='true'>→</span>
						</Link>
					</article>
				))}
				<article className='pricing-card pricing-survey-card'>
					<p className='pricing-card-category'>Start with your site</p>
					<h3>Free Site Survey</h3>
					<p className='pricing-detail'>No-obligation property review</p>
					<p className='pricing-survey-note'>
						Understand the space and your security requirements before selecting
						a system.
					</p>
					<Link className='pricing-link' href='/#contact-form'>
						Book your survey <span aria-hidden='true'>→</span>
					</Link>
				</article>
			</div>
			<p className='pricing-footnote'>
				Displayed prices are starting prices. Confirm the final quote and
				inclusions with our team.
			</p>
		</div>
	</section>
);

export default PricingSection;
