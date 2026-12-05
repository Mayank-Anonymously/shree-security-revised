import Image from 'next/image';
import Link from 'next/link';
import {
	FaCamera,
	FaCheck,
	FaPhoneAlt,
	FaShieldAlt,
	FaWifi,
} from 'react-icons/fa';
import PhoneCallLink from '../../../common/PhoneCallLink';

const trustPoints = [
	{ value: '12+', label: 'Years of experience' },
	{ value: '1,500+', label: 'Installations' },
	{ value: '24/7', label: 'Security solutions' },
];

const SliderComponent = () => (
	<section className='home-hero' aria-labelledby='home-title'>
		<Image
			className='home-hero-image'
			src='/images/security-solutions/cctv-installation.jpg'
			alt='Two CCTV cameras mounted on a building wall'
			fill
			priority
			sizes='100vw'
		/>
		<div className='home-hero-overlay' aria-hidden='true' />
		<div className='container home-hero-container'>
			<div className='home-hero-content'>
				<p className='home-eyebrow'>
					<FaShieldAlt aria-hidden='true' /> Security for the spaces that matter
				</p>
				<h1 id='home-title'>Your Security.<br />Our Responsibility.</h1>
				<p className='home-hero-description'>
					Smart CCTV, surveillance and access control solutions designed to
					protect your home, business and everything that matters.
				</p>
				<div className='home-hero-actions'>
					<Link className='site-button site-button-primary' href='/#contact-form'>
						Get a Free Security Consultation
					</Link>
					<Link className='site-button site-button-outline' href='/#services'>
						Explore Our Solutions
					</Link>
				</div>
				<div className='hero-trust-points' aria-label='Experience and service'>
					{trustPoints.map((point) => (
						<div className='hero-trust-item' key={point.label}>
							<strong>{point.value}</strong>
							<span>{point.label}</span>
						</div>
					))}
				</div>
			</div>
			<aside className='hero-tech-card' aria-label='Security capabilities'>
				<div className='hero-tech-icon'><FaCamera aria-hidden='true' /></div>
				<p className='hero-card-eyebrow'>Designed around your site</p>
				<h2>Smarter protection, made practical.</h2>
				<ul>
					<li><FaCheck aria-hidden='true' /> Smart surveillance</li>
					<li><FaWifi aria-hidden='true' /> Remote viewing options</li>
					<li><FaShieldAlt aria-hidden='true' /> Layered protection</li>
				</ul>
				<PhoneCallLink className='hero-card-call'>
					<FaPhoneAlt aria-hidden='true' /> Talk to a security specialist
				</PhoneCallLink>
			</aside>
		</div>
	</section>
);

export default SliderComponent;
