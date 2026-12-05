import PhoneCallLink from '../../../common/PhoneCallLink';

const SliderComponent = () => (
	<section className='home-hero'>
		<div className='container'>
			<div className='home-hero-content'>
				<p className='home-eyebrow'>Security systems, thoughtfully installed</p>
				<h1>See more. Secure what matters.</h1>
				<p className='home-hero-description'>
					CCTV, access control, video door phones and alarm systems for homes
					and businesses across Delhi NCR. Get clear advice for your property
					before you choose a system.
				</p>
				<div className='home-hero-actions'>
					<PhoneCallLink className='site-button site-button-primary'>
						Call +91 90157 04448
					</PhoneCallLink>
					<a className='site-button site-button-outline' href='#contact-form'>
						Request a consultation
					</a>
				</div>
				<ul className='home-hero-points' aria-label='Our service approach'>
					<li>Home and business security</li>
					<li>Delhi, Noida, Gurgaon and Faridabad</li>
					<li>Recommendations matched to your site</li>
				</ul>
			</div>
		</div>
	</section>
);

export default SliderComponent;
