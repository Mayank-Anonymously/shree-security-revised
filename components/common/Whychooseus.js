import Image from 'next/image';
import Link from 'next/link';
import {
	FaCheckCircle,
	FaClipboardCheck,
	FaHeadset,
	FaMapMarkedAlt,
	FaSlidersH,
	FaTools,
} from 'react-icons/fa';

const reasons = [
	{ icon: FaTools, title: 'Experienced installation team' },
	{ icon: FaCheckCircle, title: 'Quality security equipment' },
	{ icon: FaClipboardCheck, title: 'Professional site surveys' },
	{ icon: FaSlidersH, title: 'Solutions tailored to your site' },
	{ icon: FaHeadset, title: 'After-sales support' },
	{ icon: FaMapMarkedAlt, title: 'Service across Delhi NCR' },
];

const Whychooseus = () => (
	<section className='why-us-section' id='about'>
		<div className='container'>
			<div className='why-us-layout'>
				<div className='why-us-visual'>
					<Image
						src='/images/security-solutions/cctv-camera-closeup.jpg'
						alt='CCTV camera mounted beneath a building eave'
						fill
						sizes='(max-width: 900px) 100vw, 48vw'
					/>
					<div className='why-us-image-caption'>
						<span className='caption-icon'><FaCheckCircle aria-hidden='true' /></span>
						<div>
							<strong>Planned for your property</strong>
							<span>Thoughtful coverage. Clear handover.</span>
						</div>
					</div>
				</div>
				<div className='why-us-copy'>
					<p className='section-eyebrow'>Why Shree Security Camera</p>
					<h2>Security You Can Trust. Technology You Can Depend On.</h2>
					<p>
						Good security is more than equipment. We help you think through
						coverage, installation and everyday use, then support you in
						choosing a system that fits the site.
					</p>
					<div className='why-us-reasons'>
						{reasons.map(({ icon: Icon, title }) => (
							<div className='why-us-reason' key={title}>
								<Icon aria-hidden='true' />
								<span>{title}</span>
							</div>
						))}
					</div>
					<Link className='site-button site-button-outline' href='/about-us'>
						About our approach
					</Link>
				</div>
			</div>
		</div>
	</section>
);

export default Whychooseus;
