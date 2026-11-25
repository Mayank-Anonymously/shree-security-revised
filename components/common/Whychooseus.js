'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Whychooseus = () => {
	useEffect(() => {
		AOS.init({ once: true });
	}, []);

	const bars = [
		{ label: 'Commercial CCTV System', value: 75 },
		{ label: 'Office & Industrial Security', value: 85 },
		{ label: 'School & Hospital Security', value: 95 },
		{ label: 'Mall & Superstore Security', value: 80 },
	];

	return (
		<section className='progress-section_one'>
			<div className='container'>
				<div className='row'>
					<div className='col-md-12 col-xl-6'>
						<div className='pbmit-animation-style3'>
							<div className='mt-5'>
								<img
									src='/images/homepage-1/security.png'
									className='img-fluid'
									alt='Security'
								/>
							</div>
						</div>
					</div>

					<div className='col-md-12 col-xl-6'>
						<div className='progress-one_right'>
							<div className='pbmit-heading-subheading animation-style2'>
								<h4 className='pbmit-subtitle'>Why people choose us?</h4>
								<h2 className='pbmit-title'>
									Security systems built for homes, offices, and institutions
								</h2>
								<div className='pbmit-heading-desc'>
									With 12+ years of hands-on experience, fast site visits, and
									reliable hardware partnerships, we design security systems
									that protect entrances, assets, and daily operations with HD
									video, night vision, access control, and real-time mobile
									monitoring.
								</div>
							</div>

							<div className='row g-3 mt-2 mb-3'>
								<div className='col-md-6'>
									<div className='bg-light rounded-3 p-3 h-100'>
										<strong>1500+</strong>
										<p className='mb-0 text-muted'>Installations completed</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='bg-light rounded-3 p-3 h-100'>
										<strong>30 min</strong>
										<p className='mb-0 text-muted'>Average response time</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='bg-light rounded-3 p-3 h-100'>
										<strong>12+ Years</strong>
										<p className='mb-0 text-muted'>Security expertise</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='bg-light rounded-3 p-3 h-100'>
										<strong>Free Survey</strong>
										<p className='mb-0 text-muted'>
											Site review + recommendation
										</p>
									</div>
								</div>
							</div>

							{bars.map((bar, idx) => (
								<div
									className='progressbar'
									key={idx}>
									<span className='progress-label'>{bar.label}</span>
									<div className='progress progress-lg progress-percent-bg'>
										<div
											className='progress-bar aos'
											data-aos='slide-right'
											data-aos-delay='200'
											data-aos-duration='1000'
											data-aos-easing='ease-in-out'
											role='progressbar'
											aria-valuenow={bar.value}
											aria-valuemin='0'
											aria-valuemax='100'
											style={{ width: `${bar.value}%` }}>
											<span className='progress-percent'>{bar.value}%</span>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Whychooseus;
