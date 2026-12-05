'use client';
import { useState } from 'react';

const ContactForm = () => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [number, setNumber] = useState('');
	const [message, setMessage] = useState('');
	const [success, setSuccess] = useState();
	const [isSubmitting, setIsSubmitting] = useState(false);

	const sendQuery = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSuccess(undefined);

		try {
			const response = await fetch('/api/query', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, number, query: message }),
			});
			const result = await response.json();

			if (!response.ok || !result?.ok) {
				setSuccess(false);
				return;
			}

			setSuccess(true);
			if (typeof window.gtag === 'function') {
				window.gtag('event', 'conversion', {
					send_to: 'AW-16712967012/Jtl3CIL-rr8dEOTGrqE-',
				});
			}
			setName('');
			setEmail('');
			setNumber('');
			setMessage('');
		} catch (error) {
			console.error(error);
			setSuccess(false);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='contact-form_main'>
			<h2 className='mb-3'>Leave a message</h2>
			<form
				className='contact-form'
				onSubmit={sendQuery}
				id='contact-form'>
				<div className='row'>
					<div className='col-sm-6'>
						<label className='form-label' htmlFor='contact-name'>Name</label>
						<input
							id='contact-name'
							type='text'
							className='form-control'
							placeholder='Name'
							name='name'
							autoComplete='name'
							required
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
					<div className='col-sm-6'>
						<label className='form-label' htmlFor='contact-email'>Email</label>
						<input
							id='contact-email'
							type='email'
							className='form-control'
							placeholder='Email'
							name='email'
							autoComplete='email'
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>
					<div className='col-sm-6'>
						<label className='form-label' htmlFor='contact-phone'>Phone</label>
						<input
							id='contact-phone'
							type='tel'
							className='form-control'
							placeholder='Phone'
							name='phone'
							autoComplete='tel'
							required
							value={number}
							onChange={(e) => setNumber(e.target.value)}
						/>
					</div>

					<div className='col-sm-12'>
						<label className='form-label' htmlFor='contact-message'>How can we help?</label>
						<textarea
							id='contact-message'
							name='message'
							cols='40'
							rows='10'
							className='form-control'
							placeholder='Message'
							required
							value={message}
							onChange={(e) => setMessage(e.target.value)}
						/>
					</div>
					<div className='col-sm-12'>
						<button
							className='pbmit-btn'
							type='submit'
							disabled={isSubmitting}>
							<span className='pbmit-button-text'>
								{isSubmitting ? 'Sending...' : 'Send message'}
							</span>
						</button>
					</div>
					{success && (
						<div className='col-12 mt-3 text-success'>
							Message sent. Thank you for getting in touch.
						</div>
					)}
					{success === false && (
						<div className='col-12 mt-3 text-danger'>
							We couldn’t send your message. Please try again or call +91 9015704448.
						</div>
					)}
				</div>
			</form>
		</div>
	);
};

export default ContactForm;
