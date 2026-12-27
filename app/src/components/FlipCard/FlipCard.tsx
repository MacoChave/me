'use client';
import React, { useState } from 'react';
import './FlipCard.css';

/**
 * FlipCard component
 * @param {string} title - The title of the flip card.
 * @param {string} description - The description of the flip card.
 * @param {<string, string>[]} images - The images of the flip card in an array of name, url.
 */
export type FlipCardProps = {
	title: string;
	description: string;
	images: { name: string; url: string }[];
};

const FlipCard: React.FC<FlipCardProps> = ({ title, description, images }) => {
	const [flipped, setFlipped] = useState(false);

	// Touch screens flip on tap; with a mouse, hover already does it
	const handleClick = () => {
		if (!window.matchMedia('(hover: hover)').matches) setFlipped(!flipped);
	};

	return (
		<div
			className={`flip-card w-80 text-text-light dark:text-text-dark${flipped ? ' flip-card--flipped' : ''}`}
			tabIndex={0}
			onClick={handleClick}>
			<div className='flip-card__inner'>
				<div className='flip-card__face bg-surface-light dark:bg-surface-dark'>
					<h2 className='text-xl font-bold'>{title}</h2>
					<p className='text-textSecondary-light dark:text-text-dark'>
						{description}
					</p>
				</div>
				<div className='flip-card__face flip-card__back bg-surface-light dark:bg-surface-dark'>
					<h3 className='text-lg font-semibold text-textSecondary-light dark:text-text-dark'>
						{title}
					</h3>
					<div className='grid grid-cols-3 gap-4'>
						{images.map(({ name, url }, index) => (
							<div
								className='flip-card__icon'
								style={{ '--i': index } as React.CSSProperties}
								key={name}>
								<img
									src={url}
									alt={`Image ${name}`}
									className='h-12 object-cover rounded-md'
								/>
								<span className='flip-card__tooltip bg-primary text-white rounded-lg px-2 py-1 text-sm'>
									{name}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default FlipCard;
