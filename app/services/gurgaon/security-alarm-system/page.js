import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'Security Alarm System in Gurgaon | Burglar Alarm Installation',
	description:
		'Discuss intrusion alarm options in Gurgaon for homes and businesses. Plan suitable sensors, control points and alert methods around your property.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/gurgaon/security-alarm-system',
	},
	openGraph: {
		title: 'Security Alarm System in Gurgaon',
		description:
			'Discuss intrusion alarm sensors, control panels and alert options for properties in Gurgaon.',
		url: 'https://www.shreesecuritycamera.com/services/gurgaon/security-alarm-system',
	},
};

export default function GurgaonAlarmPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Gurgaon Alarm Systems
								</p>
								<h1 className='mb-3'>Security Alarm System in Gurgaon</h1>
								<p className='lead text-muted'>
									Consider intrusion sensors and an alarm panel for the doors,
									windows or areas you want to monitor. Equipment and alert
									options depend on the property and selected system.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Get alarm quote
									</Link>
									<Link
										href='/services/gurgaon'
										className='btn btn-outline-primary text-decoration-none'>
										See all Gurgaon services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Plan alarm coverage for your property</h2>
								<ul>
									<li>Identify doors, windows and interior areas for sensors</li>
									<li>Decide how users will arm and disarm the panel</li>
									<li>Choose who should receive alerts and how they are sent</li>
									<li>Assess fire detection separately against applicable safety requirements</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Protect your property</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss sensor placement, panel options and alert requirements with our team.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Schedule call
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
