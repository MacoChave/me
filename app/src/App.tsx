// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useEffect, useState } from 'react';
import './App.css';
import { MainLayout } from './layouts/MainLayout';
import { SectionLayout } from './layouts/SectionLayout';
import { AboutMe } from './pages/AboutMe';
import { Knowledges } from './pages/Knowledges';
import { Projects } from './pages/Projects';
import { Grades } from './pages/Grades';
import { Button } from './components/Button';
import { Snow } from './components/Snow';

const THEME_KEY = 'theme';

// Saved choice first, system preference otherwise
const getInitialDarkMode = () => {
	try {
		const saved = localStorage.getItem(THEME_KEY);
		if (saved) return saved === 'dark';
	} catch {
		// Storage unavailable: fall back to the system preference
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

function App() {
	const [darkMode, setDarkMode] = useState(getInitialDarkMode);

	const handleMode = () => {
		setDarkMode(!darkMode);
		try {
			localStorage.setItem(THEME_KEY, darkMode ? 'light' : 'dark');
		} catch {
			// Storage unavailable: the choice lasts until the page is closed
		}
	};

	useEffect(() => {
		document.documentElement.classList.toggle('dark', darkMode);
	}, [darkMode]);

	return (
		<div className='min-h-screen flex flex-col bg-footer-light dark:bg-footer-dark'>
			<Snow />
			<Button
				label={darkMode ? 'Light' : 'Dark'}
				className='fixed top-4 right-4'
				isFab={true}
				variant='primary'
				startElement={darkMode ? '☀️' : '🌙'}
				onClick={handleMode}
			/>
			<MainLayout>
				<SectionLayout title='About me'>
					<AboutMe />
				</SectionLayout>
				<SectionLayout title='Education'>
					<Grades />
				</SectionLayout>
				<SectionLayout title='Knowledges'>
					<Knowledges />
				</SectionLayout>
				<SectionLayout title='Projects'>
					<Projects />
				</SectionLayout>
			</MainLayout>
		</div>
	);
}

export default App;
