import Screen from '../components/common/Screen';
import AboutUs from '../components/Screens/Home/sections/Aboutus';
import ServiceHome from '../components/Screens/Home/sections/ServiceHome';
import SliderComponent from '../components/Screens/Home/sections/Slider';
import NumberBanner from '../components/common/NumberBanner';
import Whychooseus from '../components/common/Whychooseus';
import LeadForm from '../components/common/LeadForm';
import Howwework from '../components/Screens/AboutUs/sections/Howwework';
import Testimonials from '../components/common/Testimonials';

export default function Home() {
	return (
		<Screen>
			<SliderComponent />
			<AboutUs />
			<ServiceHome />
			<Whychooseus />
			<Testimonials />
			<Howwework />
			<section className='consultation-section'>
				<div className='container'>
					<div className='row align-items-center g-4'>
						<div className='col-lg-6'>
							<div className='mb-4'>
								<p className='section-eyebrow'>Start with your requirements</p>
								<h2 className='mb-3'>A security plan that fits your property</h2>
								<p className='text-muted'>
									The right setup depends on what you need to protect, where
									people enter, and how you want to review footage or manage
									access. Tell us a little about your site and we’ll help you
									work out the next step.
								</p>
							</div>
						</div>
						<div className='col-lg-6'>
							<LeadForm
								title='Talk through your security needs'
								subtitle='Share your location and requirements. Our team will follow up to discuss suitable options and a quote.'
							/>
						</div>
					</div>
				</div>
			</section>
			<NumberBanner />
		</Screen>
	);
}
