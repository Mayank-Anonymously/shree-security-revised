'use client';
import React from 'react';
import PhoneCallLink from './PhoneCallLink';

const NumberBanner = () => {
	return (
		<>
			<section className='overflow-hidden'>
				<div className='container'>
					<div className='about-us_one'>
						<div className='about-us-one_bg'></div>
						<div className='row'>
							<div className='col-md-2'></div>
							<div className='col-md-8'>
								<div className='pbmit-ihbox-style-4'>
									<div className='pbmit-ihbox-headingicon'>
										<div className='pbmit-ihbox-contents'>
											<h4 className='pbmit-heading'>Get a Free Site Survey</h4>
											<h2 className='pbmit-title '>
												<PhoneCallLink className='text-white text-decoration-none'>
													+91 9015704448
												</PhoneCallLink>
											</h2>
											<div className='pbmit-heading-desc'>
												Protect your property with trusted CCTV, access control,
												and alarm
												<br /> solutions designed for homes, businesses, and
												institutions.
											</div>
										</div>
									</div>
								</div>
							</div>
							<div className='col-md-2'></div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default NumberBanner;
