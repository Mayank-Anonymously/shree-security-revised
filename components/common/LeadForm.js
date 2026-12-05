'use client';

import { useState } from 'react';
import PhoneCallLink from './PhoneCallLink';

const initialValues = {
	name: '',
	phone: '',
	city: '',
	service: '',
	message: '',
};

const LeadForm = ({
	title = 'Get a Free Quote',
	subtitle = 'Tell us what you need and our team will follow up to discuss suitable options.',
}) => {
	const [form, setForm] = useState(initialValues);
	const [status, setStatus] = useState({ type: '', message: '' });
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		setStatus({ type: '', message: '' });

		try {
			const response = await fetch('/api/query', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: form.name,
					number: form.phone,
					city: form.city,
					service: form.service,
					query:
						form.message ||
						`Service needed: ${form.service || 'General security consultation'}`,
					email: 'lead@shreesecuritycamera.com',
				}),
			});

			const result = await response.json();
			if (response.ok && result?.ok) {
				setStatus({
					type: 'success',
					message:
						'Thank you! Our team will contact you shortly with a free quote.',
				});
				if (typeof window !== 'undefined' && window.gtag) {
					window.gtag('event', 'generate_lead', {
						event_category: 'lead',
						event_label: form.service || 'security_quote',
						value: 1,
					});
				}
				setForm(initialValues);
			} else {
				setStatus({
					type: 'error',
					message: 'Something went wrong. Please call us directly.',
				});
			}
		} catch (error) {
			console.error(error);
			setStatus({
				type: 'error',
				message: 'Something went wrong. Please call us directly.',
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div
			id='contact-form'
			className='bg-light rounded-4 p-4 p-lg-5 shadow-sm border'>
			<div className='mb-4'>
				<p className='text-uppercase text-primary fw-bold mb-2'>
					Free Consultation
				</p>
				<h2 className='mb-2'>{title}</h2>
				<p className='text-muted mb-0'>{subtitle}</p>
			</div>

			<form
				onSubmit={handleSubmit}
				className='row g-3'>
				<div className='col-md-6'>
					<label className='form-label' htmlFor='lead-name'>Name</label>
					<input
						id='lead-name'
						type='text'
						name='name'
						className='form-control'
						placeholder='Your name'
						autoComplete='name'
						required
						value={form.name}
						onChange={handleChange}
					/>
				</div>

				<div className='col-md-6'>
					<label className='form-label' htmlFor='lead-phone'>Phone</label>
					<input
						id='lead-phone'
						type='tel'
						name='phone'
						className='form-control'
						placeholder='Your phone number'
						autoComplete='tel'
						required
						value={form.phone}
						onChange={handleChange}
					/>
				</div>

				<div className='col-md-6'>
					<label className='form-label' htmlFor='lead-city'>City</label>
					<input
						id='lead-city'
						type='text'
						name='city'
						className='form-control'
						placeholder='Delhi / Noida / Gurgaon / Faridabad'
						required
						value={form.city}
						onChange={handleChange}
					/>
				</div>

				<div className='col-md-6'>
					<label className='form-label' htmlFor='lead-service'>Service Needed</label>
					<input
						id='lead-service'
						type='text'
						name='service'
						className='form-control'
						placeholder='CCTV / Biometric / Alarm / Access Control'
						required
						value={form.service}
						onChange={handleChange}
					/>
				</div>

				<div className='col-12'>
					<label className='form-label' htmlFor='lead-message'>Message</label>
					<textarea
						id='lead-message'
						name='message'
						className='form-control'
						rows='4'
						placeholder='Tell us about your property, area, and security requirements.'
						value={form.message}
						onChange={handleChange}
					/>
				</div>

				<div className='col-12'>
					<button
						type='submit'
						className='btn btn-primary px-4 py-3 rounded-pill text-decoration-none'
						disabled={isSubmitting}>
						{isSubmitting ? 'Sending...' : 'Request a consultation'}
					</button>
				</div>

				{status.message && (
					<div
						className={`col-12 mt-2 ${status.type === 'success' ? 'text-success' : 'text-danger'}`}>
						{status.message}
						{status.type === 'error' && (
							<>
								{' '}
								<PhoneCallLink className='text-danger fw-bold'>
									Call +91 9015704448
								</PhoneCallLink>
							</>
						)}
					</div>
				)}
			</form>
		</div>
	);
};

export default LeadForm;
