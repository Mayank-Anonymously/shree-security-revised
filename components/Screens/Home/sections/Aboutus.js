import React from 'react';
import Image from 'next/image';

const AboutUs = () => {
	return (
		<section className='about-section_one'>
			<div className='container'>
				<div className='row'>
					<div className='col-md-12 col-xl-6'>
						<div className='about-one_leftbox'>
							<div className='pbmit-shape-pentagon'>
								<Image
									src='/images/homepage-1/about-demo1-bg.jpg'
									className='img-fluid'
									alt='shape-one'
									width={640}
									height={520}
								/>
							</div>
							<div className='about-one_img02'>
								<Image
									src='/images/homepage-1/cctv-ab-01.png'
									className='img-fluid'
									alt='shape-two'
									width={480}
									height={420}
								/>
							</div>
						</div>
					</div>
					<div className='col-md-12 col-xl-6'>
						<div className='about-one_right'>
							<div className='pbmit-heading-subheading animation-style2'>
								<h4 className='pbmit-subtitle'>About Us</h4>
								<h2 className='pbmit-title'>
									Security planned around the way you use your space.
								</h2>
								<div className='pbmit-heading-desc'>
									Shree Security Camera helps homes and businesses choose
									practical security systems for their entrances, shared areas,
									and important assets. We explain the options, plan coverage
									around the site, and help you understand how to use your
									system after installation.
								</div>
							</div>
							<div className='about-one_ihbox'>
								<div className='row'>
									<div className='col-md-6'>
										<div className='pbmit-ihbox-style-2'>
											<div className='pbmit-ihbox-headingicon'>
												<div className='pbmit-ihbox-contents'>
													<h2 className='pbmit-title'>For businesses</h2>
													<h4 className='pbmit-heading'>CCTV System</h4>
													<div className='pbmit-heading-desc'>
														Plan camera views for entrances, work areas and
														customer-facing spaces, with recording suited to
														your site and operating needs.
													</div>
												</div>
											</div>
										</div>
										<div className='about-one_btn'>
											<a
												className='pbmit-btn'
												href='/about-us'>
												<span>More </span>
											</a>
										</div>
									</div>
									<div className='col-md-6 ps-md-0'>
										<div className='pbmit-ihbox-style-2'>
											<div className='pbmit-ihbox-headingicon'>
												<div className='pbmit-ihbox-contents'>
													<h2 className='pbmit-title'>For homes</h2>
													<h4 className='pbmit-heading'>CCTV System</h4>
													<div className='pbmit-heading-desc'>
														Monitor key entry points and common areas, and
														choose a setup that is straightforward for your
														household to view and manage.
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
export default AboutUs;
