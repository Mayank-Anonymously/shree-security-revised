import Link from 'next/link';

const steps = [
	{
		number: '01',
		title: 'Contact us',
		description: 'Tell us about your security requirements and your location.',
	},
	{
		number: '02',
		title: 'Free site survey',
		description: 'We review the property and understand what needs protection.',
	},
	{
		number: '03',
		title: 'Customized installation',
		description: 'Get a suitable system professionally installed for your site.',
	},
	{
		number: '04',
		title: 'Support & assistance',
		description: 'Get guidance on using your security setup after installation.',
	},
];

const Howwework = () => (
	<section className='process-section' id='how-it-works'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>Simple from the first conversation</p>
				<h2>How it works</h2>
				<p>
					A clear path from understanding your needs to getting comfortable
					with your new system.
				</p>
			</div>
			<div className='process-grid'>
				{steps.map((step) => (
					<article className='process-step' key={step.number}>
						<span className='process-number'>{step.number}</span>
						<h3>{step.title}</h3>
						<p>{step.description}</p>
					</article>
				))}
			</div>
			<div className='section-action'>
				<Link className='site-button site-button-primary' href='/#contact-form'>
					Start with a free site survey
				</Link>
			</div>
		</div>
	</section>
);

export default Howwework;
