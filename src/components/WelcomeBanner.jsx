import React from 'react';
import Countdown from './Countdown.jsx';

const RSVP_FORM_URL =
	'https://docs.google.com/forms/d/e/1FAIpQLSevC5QLmpMLpe3fRUWbXMUZ7qhPjfUPMotIwcMxNtJ3hgu8Rw/viewform?usp=dialog';

export default function WelcomeBanner({ imageSrc, welcomeText }) {
	return (
		<div className="relative min-h-[110vh] w-full overflow-hidden">
			<div
				className="absolute inset-0 bg-cover bg-center"
				style={{ backgroundImage: (() => {
					try {
						if (imageSrc.endsWith('-1800.webp')) {
							const base = imageSrc.replace('-1800.webp', '');
							const webp1x = `${base}-1200.webp`;
							const webp2x = `${base}-1800.webp`;
							const jpg1x = `${base}-1200.jpg`;
							const jpg2x = `${base}-1800.jpg`;
							return `image-set(url('${webp1x}') 1x type('image/webp'), url('${webp2x}') 2x type('image/webp'), url('${jpg1x}') 1x type('image/jpeg'), url('${jpg2x}') 2x type('image/jpeg'))`;
						}
					} catch (e) {
						// ignore parse errors and fall back to plain url()
					}
					return `url(${imageSrc})`;
				})() }}
			/>
			<div className="absolute inset-0 bg-plum-purple/40 mix-blend-multiply" />

			<div className="relative z-10 flex min-h-[110vh] flex-col items-center justify-start gap-6 px-6 py-24 text-center text-cornsilk">
				<h1 className="font-display text-4xl font-bold drop-shadow-sm md:text-6xl">
					{welcomeText}
				</h1>
				<p className="mt-2 max-w-xl text-sm opacity-90 md:text-base">
					We&apos;re getting married — join us for an unforgettable celebration.
				</p>

				<div className="mt-6 w-full max-w-2xl">
					<Countdown targetDate={new Date('2026-07-18T17:45:00-10:00')} />
				</div>

				<div className="mt-8 w-full max-w-lg text-center">
					<p className="text-lg">
						Please fill out our survey to help us with the planning process.
					</p>
					<a
						href={RSVP_FORM_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-4 inline-block rounded-lg bg-plum-purple px-8 py-3 font-bold text-cornsilk shadow-lg transition-transform hover:scale-105"
					>
						Open Survey
					</a>
				</div>
			</div>
		</div>
	);
}
