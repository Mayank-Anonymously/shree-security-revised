import Image from 'next/image';

const industries = [
	{ name: 'Residential Homes', image: '/images/india/mumbai-home.jpg' },
	{ name: 'Corporate Offices', image: '/images/india/hyderabad-office.jpg' },
	{ name: 'Factories & Warehouses', image: '/images/india/valparai-factory.jpg' },
	{ name: 'Schools & Colleges', image: '/images/india/hyderabad-school.jpg' },
	{ name: 'Hospitals', image: '/images/india/osmania-hospital.jpg' },
	{ name: 'Retail Stores', image: '/images/india/bengaluru-market.jpg' },
	{ name: 'Shopping Malls', image: '/images/india/bengaluru-mall.jpg' },
	{ name: 'Commercial Buildings', image: '/images/india/bengaluru-apartments.jpg' },
];

const IndustriesSection = () => (
	<section className='industries-section' id='industries'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>Security for every environment</p>
				<h2>Industries We Protect</h2>
				<p>
					Every site has different access points, operating hours and people to
					consider. We help plan security around the way each space is used.
				</p>
			</div>
			<div className='industries-grid'>
				{industries.map((industry) => (
					<article className='industry-card' key={industry.name}>
						<Image
							src={industry.image}
							alt=''
							fill
							sizes='(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw'
						/>
						<div className='industry-card-overlay' />
						<h3>{industry.name}</h3>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default IndustriesSection;
