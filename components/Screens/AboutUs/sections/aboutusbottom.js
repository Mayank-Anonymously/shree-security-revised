import React from 'react';
import PhoneCallLink from '../../../common/PhoneCallLink';

const Aboutusbottom = () => {
	return (
		<>
			<section className='about-us-bottom_section section-lgt'>
				<div className='container'>
					<div className='about-us-bottom_box'>
						<div className='row g-0'>
							<div className='col-md-5 about-us-bottom_col1'>
								<div className='pbmit_heading'>
									<h2>
										We are <span> No. #1 Security</span> System Company
									</h2>
								</div>
							</div>
							<div className='col-md-2 about-us-bottom_col2'>
								<div
									className='img_box'
									data-aos='zoom-in'
									data-aos-duration='1500'>
									<img
										src='/images/homepage-3/hexa-img.png'
										className='img-fluid'
										alt='hexa'
									/>
								</div>
							</div>
							<div className='col-md-5 about-us-bottom_col3'>
								<div className='ihbox-style7_box'>
									<div className='pbmit-ihbox-style-7'>
										<div className='pbmit-ihbox-box'>
											<h2 className='pbmit-title'>
												<span className='pbmit-globalcolor'>Call Now : </span>
												<PhoneCallLink className='text-decoration-none'>
													+91 9015704448
												</PhoneCallLink>
											</h2>
											<div className='pbmit-heading-desc'>
												Same-Day Appointments Available
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default Aboutusbottom;
