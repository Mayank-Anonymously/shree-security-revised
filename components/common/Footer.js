import React from 'react';
import Link from 'next/link';
import PhoneCallLink from './PhoneCallLink';

const Footer = () => {
	return (
		<>
			<footer className='footer-style-1 site-footer pbmit-bg-color-light'>
				<div className='pbmit-footer-widget-area'>
					<div className='container'>
						<div className='row'>
							<div className='pbmit-footer-widget-col-1 col-md-6 col-lg-3'>
								<aside className='widget widget_text'>
									<h2 className='widget-title'>Contact Us</h2>
								</aside>
								<aside className='pbm_addons_contact_widget'>
									<div className='pbmit-contact-widget-lines'>
										<div className='pbmit-contact-widget-line pbmit-contact-widget-address'>
											A-146, Top Floor, Veer Savarkar Block, Block S1, <br />
											Shakarpur, Delhi, 110092, India
										</div>
										<div className='pbmit-contact-widget-line pbmit-contact-widget-phone'>
											<PhoneCallLink className='text-decoration-none text-black'>
												Call now: +91 9015704448
											</PhoneCallLink>
										</div>
										<div className='pbmit-contact-widget-line pbmit-contact-widget-email'>
											<a href='mailto:support@shreesecuritycamera.com'>
												support@shreesecuritycamera.com
											</a>
										</div>
									</div>
								</aside>
							</div>

							<div className='pbmit-footer-widget-col-2 col-md-6 col-lg-3'>
								<div className='widget'>
									<h2 className='widget-title'>Services</h2>
									<div className='textwidget'>
										<ul>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/cctv-installation'>
													CCTV Camera Installation
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/electronic-door-lock'>
													Electronic Door Lock
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/biometric-machine'>
													Biometric &amp; Access Control System
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/video-door-phone'>
													Video Door Phone
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/security-alarm-panel'>
													Security Alarm &amp; Fire Alarm
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/delhi'>
													Delhi Security Cameras
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/noida'>
													Noida Security Cameras
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/gurgaon'>
													Gurgaon Security Cameras
												</Link>
											</li>
											<li>
												<Link
													className='text-decoration-none text-black'
													href='/services/faridabad'>
													Faridabad Security Cameras
												</Link>
											</li>
										</ul>
									</div>
								</div>
							</div>

							<div className='pbmit-footer-widget-col-3 col-md-6 col-lg-3'>
								<div className='widget'>
									<h2 className='widget-title'>Our pages</h2>
									<ul>
										<li>
											<Link href='/'>Home</Link>
										</li>
										<li>
											<Link href='/about-us'>About</Link>
										</li>
										<li>
											<Link href='/services'>All Services</Link>
										</li>
										<li>
											<Link href='/privacy-policy'>Privacy Policy</Link>
										</li>
										<li>
											<Link href='/terms-and-conditions'>Terms &amp; Conditions</Link>
										</li>
										<li>
											<Link href='/services/delhi'>Delhi</Link>
										</li>
										<li>
											<Link href='/services/noida'>Noida</Link>
										</li>
										<li>
											<Link href='/services/gurgaon'>Gurgaon</Link>
										</li>
										<li>
											<Link href='/services/faridabad'>Faridabad</Link>
										</li>
										<li>
											<Link href='/contact-us'>Contact us</Link>
										</li>
									</ul>
								</div>
							</div>

							<div className='pbmit-footer-widget-col-3 col-md-6 col-lg-3'>
								<div className='widget'>
									<h2 className='widget-title'>Need assistance?</h2>
									<p>
										Call or email us with your location and the type of security
										system you are considering. We serve Delhi NCR.
									</p>
									<PhoneCallLink className='text-decoration-none text-black fw-bold'>
										+91 9015704448
									</PhoneCallLink>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className='pbmit-footer-text-area'>
					<div className='container'>
						<div className='pbmit-footer-text-inner'>
							<div className='row'>
								<div className='col-md-12'>
									<div className='pbmit-footer-copyright-text-area'>
										© 2026 <Link href='/'>Shree Security Camera</Link>. All rights reserved.
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</>
	);
};

export default Footer;
