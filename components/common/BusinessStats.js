const businessStats = [
	{ value: '1,500+', label: 'Successful installations' },
	{ value: '12+', label: 'Years of experience' },
	{ value: '30 min', label: 'Average response time' },
	{ value: 'Free', label: 'No-obligation site survey' },
];

const BusinessStats = () => (
	<section className='business-stats-section' aria-label='Shree Security Camera at a glance'>
		<div className='container'>
			<div className='business-stats-grid'>
				{businessStats.map((stat) => (
					<div className='business-stat' key={stat.label}>
						<strong>{stat.value}</strong>
						<span>{stat.label}</span>
					</div>
				))}
			</div>
		</div>
	</section>
);

export default BusinessStats;
