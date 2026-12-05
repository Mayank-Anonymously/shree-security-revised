import React from 'react';
import Image from 'next/image';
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
										Let’s find the right <span> security system</span> for your property
									</h2>
								</div>
							</div>
							<div className='col-md-2 about-us-bottom_col2'>
								<div
									className='img_box'
									data-aos='zoom-in'
									data-aos-duration='1500'>
									<Image
										src='/images/homepage-3/hexa-img.png'
										className='img-fluid'
										alt='hexa'
										width={420}
										height={420}
									/>
								</div>
							</div>
							<div className='col-md-5 about-us-bottom_col3'>
								<div className='ihbox-style7_box'>
									<div className='pbmit-ihbox-style-7'>
										<div className='pbmit-ihbox-box'>
											<h2 className='pbmit-title'>
												<span className='pbmit-globalcolor'>Speak with our team: </span>
												<PhoneCallLink className='text-decoration-none'>
													+91 9015704448
												</PhoneCallLink>
											</h2>
											<div className='pbmit-heading-desc'>
												Ask about service availability in your area.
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
