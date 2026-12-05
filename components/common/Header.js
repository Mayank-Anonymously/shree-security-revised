import React from 'react';
import PreHeader from './Header/PreHeader';
import MainNav from './Header/MainNav';

const Header = () => {
	return (
		<header className='site-header header-style-1'>
			<PreHeader />
			<div className='site-header-menu pbmit-bg-color-global'>
				<div className='container'>
					<div className='pbmit-header-content'>
						<MainNav />
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
