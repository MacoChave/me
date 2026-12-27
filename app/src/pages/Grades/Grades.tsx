import React from 'react';
import './Grades.css';

const education = [
	{
		school: 'Universidad de San Carlos de Guatemala',
		program: 'Engineering, Sciences and Systems',
		period: '2010 – 2022',
	},
];

const certifications = [
	'DevOps de Cero a Avanzado: CI/CD y entornos reales con Docker, Kubernetes, Jenkins, AWS, Git',
	'Introduction to Oracle SQL',
	'Introduction to Python',
	'Introduction to R',
	'HTML Fundamentals',
];

const languages = ['Spanish (Native)', 'English (Elementary)'];

const cardClass =
	'bg-surface-light dark:bg-surface-dark rounded-lg shadow-lg p-8';

const Grades: React.FC = () => {
	return (
		<div className='grades grid gap-8 md:grid-cols-2'>
			<div className={`${cardClass} md:col-span-2`}>
				{education.map(({ school, program, period }) => (
					<div key={school}>
						<h3 className='text-xl font-bold'>{school}</h3>
						<p>{program}</p>
						<p className='text-textSecondary-light dark:text-textSecondary-dark'>
							{period}
						</p>
					</div>
				))}
			</div>
			<div className={cardClass}>
				<h3 className='text-lg font-semibold mb-2'>Certifications</h3>
				<ul className='list-disc pl-5 space-y-1'>
					{certifications.map((name) => (
						<li key={name}>{name}</li>
					))}
				</ul>
			</div>
			<div className={cardClass}>
				<h3 className='text-lg font-semibold mb-2'>Languages</h3>
				<ul className='list-disc pl-5 space-y-1'>
					{languages.map((name) => (
						<li key={name}>{name}</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default Grades;
