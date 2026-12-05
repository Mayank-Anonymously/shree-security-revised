import Image from 'next/image';
import Link from 'next/link';
import {
	FaBell,
	FaCamera,
	FaFingerprint,
	FaKey,
	FaLock,
	FaVideo,
} from 'react-icons/fa';

const serviceItems = [
	{
		image: '/images/homepage-1/service/service-02.jpg',
		icon: FaCamera,
		title: 'CCTV Camera Installation',
		description:
			'Plan camera placement, recording and viewing options around your key entrances and activity areas.',
		link: '/services/cctv-installation',
	},
	{
		image: '/images/security-solutions/biometric-attendance.jpg',
		icon: FaFingerprint,
		title: 'Biometric Attendance Systems',
		description:
			'Compare attendance readers based on your team size, workflow and reporting needs.',
		link: '/services/biometric-machine',
	},
	{
		image: '/images/security-solutions/access-control-terminal.jpg',
		icon: FaKey,
		title: 'Access Control Systems',
		description:
			'Plan managed entry for selected doors with reader and credential options matched to your site.',
		link: '/services/access-control-system',
	},
	{
		image: '/images/security-solutions/electronic-door-lock.jpg',
		icon: FaLock,
		title: 'Electronic Door Locks',
		description:
			'Compare keyless entry options based on door compatibility and how access is managed.',
		link: '/services/electronic-door-lock',
	},
	{
		image: '/images/security-solutions/video-door-phone.jpg',
		icon: FaVideo,
		title: 'Video Door Phones',
		description:
			'Screen visitors at the entrance; indoor stations and connectivity depend on the selected model.',
		link: '/services/video-door-phone',
	},
	{
		image: '/images/security-solutions/security-alarm-keypad.jpg',
		icon: FaBell,
		title: 'Security & Fire Alarm Systems',
		description:
			'Plan sensors and alerts for areas you want to monitor; fire detection is assessed separately.',
		link: '/services/security-alarm-panel',
	},
];

const ServiceHome = () => (
	<section className='services-section' id='services' aria-labelledby='services-title'>
		<div className='container'>
			<div className='section-heading section-heading-left'>
				<p className='section-eyebrow'>End-to-end security</p>
				<h2 id='services-title'>Complete Security Solutions Under One Roof</h2>
				<p>
					Choose a single system or bring multiple layers together. We help you
					understand what suits your property and how each option works.
				</p>
			</div>
			<div className='services-grid'>
				{serviceItems.map((item) => {
					const Icon = item.icon;
					return (
						<article className='premium-service-card' key={item.title}>
							<Link className='service-card-image' href={item.link} tabIndex={-1} aria-hidden='true'>
								<Image src={item.image} alt='' fill sizes='(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw' />
							</Link>
							<div className='service-card-body'>
								<span className='service-card-icon'><Icon aria-hidden='true' /></span>
								<h3><Link href={item.link}>{item.title}</Link></h3>
								<p>{item.description}</p>
								<Link className='service-card-link' href={item.link}>
									Learn more <span aria-hidden='true'>→</span>
								</Link>
							</div>
						</article>
					);
				})}
			</div>
			<div className='section-action'>
				<Link className='site-button site-button-outline' href='/services'>
					View all services
				</Link>
			</div>
		</div>
	</section>
);

export default ServiceHome;
