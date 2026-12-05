import Header from './Header';
import Footer from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

const Screen = ({ children }) => (
	<div className='page-wrapper'>
		<Header />
		<main className='page-main'>{children}</main>
		<Footer />
	</div>
);

export default Screen;
