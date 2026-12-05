'use client';

import { useState } from 'react';
import PhoneCallLink from './PhoneCallLink';

const initialValues = {
	name: '',
	phone: '',
	city: '',
	propertyType: '',
	service: '',
	message: '',
};

const LeadForm = ({
	title = 'Get your free security consultation',
	subtitle = 'Share a few details about your property and our team will help you plan the next step.',
}) => {
	const [form, setForm] = useState(initialValues);
	const [status, setStatus] = useState({ type: '', message: '' });
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;
		setForm((previous) => ({ ...previous, [name]: value }));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		const phoneDigits = form.phone.replace(/\D/g, '');
		if (
			!/^[+0-9\s()-]+$/.test(form.phone) ||
			phoneDigits.length < 8 ||
			phoneDigits.length > 15
		) {
			setStatus({
				type: 'error',
				message: 'Enter a valid phone number with 8 to 15 digits.',
			});
			return;
		}

		setIsSubmitting(true);
		setStatus({ type: '', message: '' });

		try {
			const query = [
				`City: ${form.city}`,
				`Property type: ${form.propertyType}`,
				`Service required: ${form.service}`,
				form.message ? `Message: ${form.message}` : '',
			]
				.filter(Boolean)
				.join('\n');

			const response = await fetch('/api/query', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: form.name,
					number: form.phone,
					email: '',
					query,
				}),
			});
			const result = await response.json();

			if (!response.ok || !result?.ok) {
				setStatus({
					type: 'error',
					message: 'We could not send your request. Please try again or call us.',
				});
				return;
			}

			setStatus({
				type: 'success',
				message: 'Your request was sent. Our team will be in touch.',
			});
			if (typeof window.gtag === 'function') {
				window.gtag('event', 'generate_lead', {
					event_category: 'lead',
					event_label: form.service || 'security_consultation',
				});
			}
			setForm(initialValues);
		} catch (error) {
			console.error(error);
			setStatus({
				type: 'error',
				message: 'We could not send your request. Please try again or call us.',
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='lead-form-card' id='contact-form'>
			<div className='lead-form-heading'>
				<p className='form-eyebrow'>No-obligation consultation</p>
				<h2>{title}</h2>
				<p>{subtitle}</p>
			</div>

			<form onSubmit={handleSubmit} className='lead-form-grid'>
				<div className='lead-form-field'>
					<label htmlFor='lead-name'>Full name</label>
					<input
						id='lead-name'
						type='text'
						name='name'
						placeholder='Enter your full name'
						autoComplete='name'
						required
						value={form.name}
						onChange={handleChange}
					/>
				</div>

				<div className='lead-form-field'>
					<label htmlFor='lead-phone'>Phone number</label>
					<input
						id='lead-phone'
						type='tel'
						name='phone'
						placeholder='+91'
						autoComplete='tel'
						inputMode='tel'
						maxLength={20}
						required
						value={form.phone}
						onChange={handleChange}
					/>
				</div>

				<div className='lead-form-field'>
					<label htmlFor='lead-city'>City</label>
					<select
						id='lead-city'
						name='city'
						required
						value={form.city}
						onChange={handleChange}>
						<option value='' disabled>Select your city</option>
						<option>Delhi</option>
						<option>Noida</option>
						<option>Gurgaon</option>
						<option>Faridabad</option>
						<option>Other Delhi NCR</option>
					</select>
				</div>

				<div className='lead-form-field'>
					<label htmlFor='lead-property-type'>Property type</label>
					<select
						id='lead-property-type'
						name='propertyType'
						required
						value={form.propertyType}
						onChange={handleChange}>
						<option value='' disabled>Select property type</option>
						<option>Home / Apartment</option>
						<option>Office</option>
						<option>Retail</option>
						<option>School / College</option>
						<option>Hospital / Clinic</option>
						<option>Factory / Warehouse</option>
						<option>Other</option>
					</select>
				</div>

				<div className='lead-form-field lead-form-field-wide'>
					<label htmlFor='lead-service'>Service required</label>
					<select
						id='lead-service'
						name='service'
						required
						value={form.service}
						onChange={handleChange}>
						<option value='' disabled>Select a service</option>
						<option>CCTV Camera Installation</option>
						<option>Biometric Attendance System</option>
						<option>Access Control System</option>
						<option>Electronic Door Lock</option>
						<option>Video Door Phone</option>
						<option>Security / Fire Alarm</option>
						<option>Multiple security solutions</option>
					</select>
				</div>

				<div className='lead-form-field lead-form-field-wide'>
					<label htmlFor='lead-message'>Message <span>(optional)</span></label>
					<textarea
						id='lead-message'
						name='message'
						rows='3'
						placeholder='Tell us anything else about your requirements.'
						value={form.message}
						onChange={handleChange}
					/>
				</div>

				<div className='lead-form-submit'>
					<button type='submit' disabled={isSubmitting}>
						{isSubmitting ? 'Sending…' : 'Get My Free Security Consultation'}
					</button>
					<p>Prefer to speak now? <PhoneCallLink>Call +91 9015704448</PhoneCallLink></p>
				</div>

				{status.message && (
					<p className={`lead-form-status is-${status.type}`} role='status' aria-live='polite'>
						{status.message}
						{status.type === 'error' && (
							<>
								{' '}<PhoneCallLink>Call +91 9015704448</PhoneCallLink>
							</>
						)}
					</p>
				)}
			</form>
		</div>
	);
};

export default LeadForm;
