import Link from 'next/link';
import { FaCamera, FaQuoteRight } from 'react-icons/fa';

const ProjectGallery = () => (
	<section className='proof-section' id='projects'>
		<div className='container'>
			<div className='section-heading'>
				<p className='section-eyebrow'>Honest project information</p>
				<h2>Project Gallery &amp; Verified Reviews</h2>
				<p>
					Every security setup should suit the property. Talk with our team about
					your requirements, service options and installation approach.
				</p>
			</div>
			<div className='proof-grid'>
				<article className='proof-card'>
					<span className='proof-icon'>
						<FaCamera aria-hidden='true' />
					</span>
					<h3>Project planning</h3>
					<p>
						Discuss camera placement, coverage goals and installation
						requirements for your home or business.
					</p>
					<Link className='proof-link' href='/contact-us'>
						Discuss your project <span aria-hidden='true'>→</span>
					</Link>
				</article>
				<article className='proof-card' id='reviews'>
					<span className='proof-icon'>
						<FaQuoteRight aria-hidden='true' />
					</span>
					<h3>Customer reviews</h3>
					<p>
						We publish customer feedback only when it can be verified and
						shared with permission.
					</p>
					<Link className='proof-link' href='/contact-us'>
						Talk with our team <span aria-hidden='true'>→</span>
					</Link>
				</article>
			</div>
		</div>
	</section>
);

export default ProjectGallery;
