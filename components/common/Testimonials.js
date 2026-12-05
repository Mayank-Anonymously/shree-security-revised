import PhoneCallLink from './PhoneCallLink';

const guidance = [
	{
		title: 'Start with the space',
		text: 'List the entrances, blind spots and high-value areas you want to monitor. A quick site discussion helps clarify what coverage is actually useful.',
	},
	{
		title: 'Choose for the job',
		text: 'Camera placement, lighting, recording needs and access rules all affect the right equipment. Compare options against your day-to-day use.',
	},
	{
		title: 'Know how to use it',
		text: 'Before choosing a system, ask how to view footage, manage users, retrieve recordings and request help if something needs attention.',
	},
];

const Testimonials = () => (
	<section className='security-guidance-section'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>A useful place to begin</p>
				<h2>Questions to ask before installing security equipment</h2>
				<p>
					A well-planned system is easier to use and better matched to your
					property. Keep these points in mind when discussing your requirements.
				</p>
			</div>
			<div className='guidance-grid'>
				{guidance.map((item) => (
					<article className='guidance-card' key={item.title}>
						<span className='guidance-mark' aria-hidden='true'>✓</span>
						<h3>{item.title}</h3>
						<p>{item.text}</p>
					</article>
				))}
			</div>
			<div className='guidance-callout'>
				<p>Want to talk through a specific site or requirement?</p>
				<PhoneCallLink className='site-text-link'>Call +91 90157 04448</PhoneCallLink>
			</div>
		</div>
	</section>
);

export default Testimonials;
