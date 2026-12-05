import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'Office Access Control in Gurgaon | Biometric & Smart Entry',
	description:
		'Compare biometric and RFID access control options for Gurgaon offices. Discuss entry points, user permissions and compatibility with existing door hardware.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/gurgaon/office-access-control',
	},
	openGraph: {
		title: 'Office Access Control in Gurgaon',
		description:
			'Modern office access control and biometric security systems in Gurgaon for controlled employee entry.',
		url: 'https://www.shreesecuritycamera.com/services/gurgaon/office-access-control',
	},
};

export default function GurgaonOfficeAccessControlPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Gurgaon Office Security
								</p>
								<h1 className='mb-3'>Office Access Control in Gurgaon</h1>
								<p className='lead text-muted'>
									Plan office entry around the doors that need controlled
									access, the people who use them and how permissions should be
									managed. Biometric and RFID options depend on the selected
									readers and compatible door hardware.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Get office security quote
									</Link>
									<Link
										href='/services/gurgaon'
										className='btn btn-outline-primary text-decoration-none'>
										Browse Gurgaon services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Questions to resolve before choosing a system</h2>
								<ul>
									<li>Which doors need controlled entry?</li>
									<li>Will users authenticate by card, fingerprint or another supported method?</li>
									<li>Who will add users and update access permissions?</li>
									<li>Does the selected reader work with your existing lock and door setup?</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Book a consultation</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss entry points, user access and equipment compatibility for your office.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Talk to us
									</Link>
								</aside>
							</div>
						</div>
					</div>
				</section>
			</div>
		</Screen>
	);
}
