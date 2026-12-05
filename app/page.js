import Screen from '../components/common/Screen';
import AboutUs from '../components/Screens/Home/sections/Aboutus';
import ServiceHome from '../components/Screens/Home/sections/ServiceHome';
import SliderComponent from '../components/Screens/Home/sections/Slider';
import BusinessStats from '../components/common/BusinessStats';
import Whychooseus from '../components/common/Whychooseus';
import IndustriesSection from '../components/common/IndustriesSection';
import PricingSection from '../components/common/PricingSection';
import ProjectGallery from '../components/common/ProjectGallery';
import LeadForm from '../components/common/LeadForm';
import Howwework from '../components/Screens/AboutUs/sections/Howwework';
import NumberBanner from '../components/common/NumberBanner';

export default function Home() {
	return (
		<Screen>
			<div className='home-main'>
				<SliderComponent />
				<BusinessStats />
				<AboutUs />
				<ServiceHome />
				<Whychooseus />
				<IndustriesSection />
				<Howwework />
				<ProjectGallery />
				<NumberBanner />
				<section className='homepage-contact-section'>
					<div className='container'>
						<div className='homepage-contact-intro'>
							<p className='section-eyebrow'>Tell us what you need</p>
							<h2>Let’s plan the right security setup for your property.</h2>
							<p>
								Share a few details and our team will help you understand the
								next steps for your site.
							</p>
						</div>
						<LeadForm />
					</div>
				</section>
			</div>
		</Screen>
	);
}
