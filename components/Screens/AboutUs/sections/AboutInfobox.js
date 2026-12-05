const focusAreas = [
	{
		number: '01',
		title: 'Understand the site',
		description:
			'We begin with your property, the people who use it and the areas you want to monitor or control.',
	},
	{
		number: '02',
		title: 'Recommend practical options',
		description:
			'Compare CCTV, access control, door phones and alarm options based on your priorities and site conditions.',
	},
	{
		number: '03',
		title: 'Help you get started',
		description:
			'Plan the agreed installation and explain the basic controls so you can use your system with confidence.',
	},
];

const AboutInfobox = () => (
	<section className='about-focus-section'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>How we help</p>
				<h2>Clear guidance at each step of your security project.</h2>
			</div>
			<div className='focus-grid'>
				{focusAreas.map((item) => (
					<article className='focus-card' key={item.number}>
						<span>{item.number}</span>
						<h3>{item.title}</h3>
						<p>{item.description}</p>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default AboutInfobox;
