import Link from 'next/link';
import Image from 'next/image';

const servicePrinciples = [
	{
		title: 'Plan coverage first',
		text: 'Think through entrances, movement paths and lighting before deciding where cameras or sensors should go.',
	},
	{
		title: 'Keep operation simple',
		text: 'Choose a system your household or staff can comfortably use to view footage and manage access.',
	},
	{
		title: 'Consider the full setup',
		text: 'Recording, storage, network coverage, power and cabling all matter alongside the devices themselves.',
	},
	{
		title: 'Ask about support',
		text: 'Understand what installation includes, how handover works and who to contact if you need assistance later.',
	},
];

const Whychooseus = () => (
	<section className='service-principles-section'>
		<div className='container'>
			<div className='service-principles-layout'>
				<div className='service-principles-image'>
					<Image
						src='/images/homepage-1/security.png'
						className='img-fluid'
						alt='Security camera overlooking a property'
						width={760}
						height={600}
					/>
				</div>
				<div>
					<p className='section-eyebrow'>Make an informed choice</p>
					<h2>Security is more than choosing a camera.</h2>
					<p className='section-intro'>
						A reliable setup depends on how your space is used, how long
						recordings are needed and who will manage the system. Consider these
						points when comparing solutions.
					</p>
					<div className='principles-grid'>
						{servicePrinciples.map((item) => (
							<article className='principle-card' key={item.title}>
								<h3>{item.title}</h3>
								<p>{item.text}</p>
							</article>
						))}
					</div>
					<Link className='site-text-link' href='/contact-us'>
						Discuss your requirements <span aria-hidden='true'>→</span>
					</Link>
				</div>
			</div>
		</div>
	</section>
);

export default Whychooseus;
