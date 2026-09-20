import Screen from '../components/common/Screen';
import AboutUs from '../components/Screens/Home/sections/Aboutus';
import ServiceHome from '../components/Screens/Home/sections/ServiceHome';
import SliderComponent from '../components/Screens/Home/sections/Slider';
import Testimonials from '../components/common/Testimonials';
import NumberBanner from '../components/common/NumberBanner';
import Whychooseus from '../components/common/Whychooseus';
import LeadForm from '../components/common/LeadForm';

export default function Home() {
	return (
		<Screen>
			<SliderComponent />
			<AboutUs />
			<ServiceHome />
			<NumberBanner />
			<Whychooseus />
			<section className='py-5 bg-white'>
				<div className='container'>
					<div className='row align-items-center g-4'>
						<div className='col-lg-6'>
							<div className='mb-4'>
								<p className='text-uppercase text-primary fw-bold mb-2'>
									Simple pricing
								</p>
								<h2 className='mb-3'>Starting packages for smarter security</h2>
							</div>
							<div className='row g-3'>
								<div className='col-md-6'>
									<div className='border rounded-4 p-4 h-100 shadow-sm'>
										<h3 className='h5 mb-2'>Home CCTV Kit</h3>
										<p className='mb-2 text-muted'>2–4 cameras</p>
										<p className='mb-0 fw-bold'>Starting at ₹12,499</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='border rounded-4 p-4 h-100 shadow-sm'>
										<h3 className='h5 mb-2'>Office CCTV Kit</h3>
										<p className='mb-2 text-muted'>4–8 cameras</p>
										<p className='mb-0 fw-bold'>Starting at ₹28,999</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='border rounded-4 p-4 h-100 shadow-sm'>
										<h3 className='h5 mb-2'>Biometric System</h3>
										<p className='mb-2 text-muted'>
											Attendance + access control
										</p>
										<p className='mb-0 fw-bold'>Starting at ₹18,999</p>
									</div>
								</div>
								<div className='col-md-6'>
									<div className='border rounded-4 p-4 h-100 shadow-sm'>
										<h3 className='h5 mb-2'>Free Site Survey</h3>
										<p className='mb-2 text-muted'>
											No-obligation property review
										</p>
										<p className='mb-0 fw-bold'>Same-day consultation</p>
									</div>
								</div>
							</div>
						</div>
						<div className='col-lg-6'>
							<LeadForm
								title='Get a Free Quote in 30 Minutes'
								subtitle='Share your city, property type, and service needed to receive a clear security recommendation and pricing estimate.'
							/>
						</div>
					</div>
				</div>
			</section>
			<Testimonials />
		</Screen>
	);
}
