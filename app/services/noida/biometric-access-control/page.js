import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'Biometric Access Control in Noida | Fingerprint & Door Security',
	description:
		'Compare biometric attendance and access-control options for Noida offices and institutions. Discuss users, entry points, reporting needs and data practices.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/noida/biometric-access-control',
	},
	openGraph: {
		title: 'Biometric Access Control in Noida',
		description:
			'Plan biometric attendance or door-entry readers around your Noida property users and access requirements.',
		url: 'https://www.shreesecuritycamera.com/services/noida/biometric-access-control',
	},
};

export default function NoidaBiometricPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Biometric Security in Noida
								</p>
								<h1 className='mb-3'>Biometric Access Control in Noida</h1>
								<p className='lead text-muted'>
									Compare biometric readers for attendance, door access or both
									at offices, schools and other workplaces in Noida. The right
									setup depends on user count, entry points and reporting needs.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Book consultation
									</Link>
									<Link
										href='/services/noida'
										className='btn btn-outline-primary text-decoration-none'>
										Back to Noida services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Plan around your team and access points</h2>
								<ul>
								<li>Decide whether attendance, door access or both are needed</li>
								<li>Estimate users, entry points and administrator roles</li>
								<li>Check compatibility with existing doors and software</li>
								<li>Set clear privacy and data-retention practices for biometric records</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Need a quote?</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss reader options, door compatibility and attendance needs for your site.
									</p>
									<Link
										href='/contact-us'
										className='btn btn-primary w-100 text-decoration-none'>
										Request free consultation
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
