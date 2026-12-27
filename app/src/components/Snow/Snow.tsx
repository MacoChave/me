import React, { useState } from 'react';
import './Snow.css';

const FLAKES = 40;

const createFlakes = () =>
	Array.from({ length: FLAKES }, () => {
		const duration = 8 + Math.random() * 10;
		return {
			left: `${Math.random() * 100}%`,
			fontSize: `${8 + Math.random() * 12}px`,
			opacity: 0.4 + Math.random() * 0.6,
			animationDuration: `${duration}s`,
			// Negative delay: flakes are already spread out on load
			animationDelay: `-${Math.random() * duration}s`,
		};
	});

// Falling snow, shown only during December (visitor's local date)
const Snow: React.FC = () => {
	const [isDecember] = useState(() => new Date().getMonth() === 11);
	const [flakes] = useState(createFlakes);

	if (!isDecember) return null;

	return (
		<div className='snow' aria-hidden='true'>
			{flakes.map((style, index) => (
				<span key={index} className='snow__flake' style={style}>
					❄
				</span>
			))}
		</div>
	);
};

export default Snow;
