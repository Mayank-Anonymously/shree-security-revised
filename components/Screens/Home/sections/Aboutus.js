import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

const solutions = [
	{
		type: 'Residential security',
		title: 'A safer, smarter home.',
		description:
			'Keep an eye on the places your family uses every day with security selected for your home and routines.',
		image: '/images/india/mumbai-home.jpg',
		items: [
			'Home CCTV cameras',
			'Mobile viewing options',
			'Video door phones',
			'Smart door locks',
		],
		link: '/services/cctv-installation',
	},
	{
		type: 'Commercial security',
		title: 'More visibility for business.',
		description:
			'Bring surveillance and entry management together for workplaces, institutions and customer-facing spaces.',
		image: '/images/india/hyderabad-office.jpg',
		items: [
			'Office and factory CCTV',
			'School and hospital security',
			'Retail store surveillance',
			'Biometric access management',
		],
		link: '/services',
	},
];

const AboutUs = () => (
	<section className='solutions-section' id='solutions'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>Security for every kind of space</p>
				<h2>Protection designed around how you live and work.</h2>
				<p>
					From a family home to a busy workplace, the right setup starts with
					understanding the people, entrances and assets that matter to you.
				</p>
			</div>
			<div className='solutions-grid'>
				{solutions.map((solution) => (
					<article className='solution-card' key={solution.type}>
						<div className='solution-image'>
							<Image src={solution.image} alt='' fill sizes='(max-width: 760px) 100vw, 50vw' />
							<div className='solution-image-overlay' />
							<span className='solution-type'>{solution.type}</span>
							<h3>{solution.title}</h3>
						</div>
						<div className='solution-copy'>
							<p>{solution.description}</p>
							<ul>
								{solution.items.map((item) => (
									<li key={item}><FaCheck aria-hidden='true' /> {item}</li>
								))}
							</ul>
							<Link className='service-card-link' href={solution.link}>
								Explore this solution <FaArrowRight aria-hidden='true' />
							</Link>
						</div>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default AboutUs;
