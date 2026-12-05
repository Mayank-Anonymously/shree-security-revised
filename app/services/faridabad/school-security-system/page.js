import Link from 'next/link';
import Screen from '../../../../components/common/Screen';
import PhoneCallLink from '../../../../components/common/PhoneCallLink';

export const metadata = {
	title: 'School Security System in Faridabad | CCTV & Access Control',
	description:
		'Plan CCTV and entry-control options for Faridabad schools. Discuss campus areas, visitor entrances, staff access and applicable privacy requirements.',
	alternates: {
		canonical:
			'https://www.shreesecuritycamera.com/services/faridabad/school-security-system',
	},
	openGraph: {
		title: 'School Security System in Faridabad',
		description:
			'Secure your school campus with CCTV, access control, and modern surveillance systems in Faridabad.',
		url: 'https://www.shreesecuritycamera.com/services/faridabad/school-security-system',
	},
};

export default function FaridabadSchoolSecurityPage() {
	return (
		<Screen>
			<div className='page-content'>
				<section className='section-xl'>
					<div className='container'>
						<div className='row mb-5'>
							<div className='col-lg-8 mx-auto text-center'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									School Security Faridabad
								</p>
								<h1 className='mb-3'>School Security System in Faridabad</h1>
								<p className='lead text-muted'>
									Discuss CCTV coverage and entry-control options for school
									entrances, shared areas and staff access points. The system
									should suit the campus layout and respect student and staff
									privacy requirements.
								</p>
								<div className='d-flex justify-content-center gap-2 flex-wrap'>
									<Link
										href='/contact-us'
										className='btn btn-primary text-decoration-none'>
										Request school security consultation
									</Link>
									<Link
										href='/services/faridabad'
										className='btn btn-outline-primary text-decoration-none'>
										View Faridabad services
									</Link>
								</div>
							</div>
						</div>
						<div className='row g-4'>
							<div className='col-lg-8'>
								<h2>Plan campus coverage and entry</h2>
								<ul>
									<li>Identify entrances, corridors and shared areas that need visibility</li>
									<li>Choose suitable staff-entry controls for the site</li>
									<li>Set clear processes for visitors and access permissions</li>
									<li>Review camera placement and data handling with student privacy in mind</li>
								</ul>
							</div>
							<div className='col-lg-4'>
								<aside className='bg-light rounded-4 p-4 shadow-sm'>
									<h3 className='h4 mb-3'>Need a school plan?</h3>
									<p className='fw-bold mb-2'>
										<PhoneCallLink>+91 9015704448</PhoneCallLink>
									</p>
									<p className='text-muted mb-3'>
										Discuss your campus layout, entry points and system requirements with our team.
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
