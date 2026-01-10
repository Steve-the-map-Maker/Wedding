import React, { useState } from 'react';

const activities = [
	{
		title: 'Golf',
		time: 'Mid Day',
		desc: 'Friday July 17th @ Kaanapali Golf Courses',
		extendedInfo: {
			When: 'Friday July 17th',
			Where: 'Kaanapali Golf Courses',
			Time: 'Mid Day',
			Link: 'https://www.kaanapaligolfcourses.com/',
			MoreText: 'If you are a golfer and wish to play a round with the groom, an email will be sent out a bit before the wedding to get times and groups set up.'
		}
	},
	{
		title: 'Welcome Party',
		desc: 'Friday July 17th @ Castaway Cafe',
		time: '5-8 pm',
		extendedInfo: {
			When: 'Friday July 17th',
			Where: 'Castaway Cafe',
			Time: '5-8 pm',
			Dress: 'Resort Casual',
			Link: 'https://www.castawaycafe.com/',
			MoreText: "Please Join us at the Castaway Cafe` from 5-8pm for a fun evening of drinks and light Hors d'oeuvre. The Castaway Cafe is located near the Sheraton."
		}
	},
	{
		title: 'Reception',
		desc: 'Saturday July 18th @ Sheraton',
		time: 'Evening',
		extendedInfo: {
			When: 'Saturday July 18th',
			Where: 'Sheraton',
			Time: 'Evening',
			Dress: 'Island Chic / Tropical Cocktail Attire',
			MoreText: 'This is the MAIN EVENT'
		}
	},
	{
		title: 'Morning After Brunch',
		time: 'Morning',
		desc: 'Sunday July 19th @ Sheraton',
		extendedInfo: {
			When: 'Sunday July 19th',
			Where: 'Sheraton',
			Time: 'Morning',
			Dress: "Casual - please don't show up in the prior nights attire 🙂",
			MoreText: "Join us for a morning after brunch to celebrate a wonderful reception and a thank you for helping make our day special."
		}
	}
];

export default function Activities() {
	const [expandedIndices, setExpandedIndices] = useState({});

	const handleToggle = (index) => {
		setExpandedIndices((prev) => ({
			...prev,
			[index]: !prev[index], // Toggle specific card
		}));
	};

	return (
		<div className="mx-auto max-w-7xl">
			<h2 className="font-display text-3xl md:text-4xl text-plum-purple mb-6 text-center">Activities</h2>
			<p className="text-center text-base md:text-lg text-gray-700 mb-8">More information to come.</p>
			<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-start">
				{activities.map((a, index) => {
					const isExpanded = !!expandedIndices[index];
					return (
						<div
							key={a.title}
							onClick={() => handleToggle(index)}
							className={`rounded-lg bg-white/80 backdrop-blur p-5 shadow ring-1 ring-plum-purple/10 transition-all duration-300 ${
								a.extendedInfo ? 'cursor-pointer hover:shadow-md' : ''
							}`}
						>
							<h3 className="font-display text-xl text-plum-purple">{a.title}</h3>
							<p className="mt-1 text-xs uppercase tracking-wide text-tropical-green">{a.time}</p>
							<p className="mt-2 text-sm text-gray-700 leading-relaxed">{a.desc}</p>
							
							{/* Indicator that more info is available if not expanded */}
							{!isExpanded && a.extendedInfo && (
								<p className="mt-3 text-xs text-plum-purple font-semibold">Click for details &rarr;</p>
							)}

							{/* Expanded Content */}
							{isExpanded && a.extendedInfo && (
								<div className="mt-4 pt-4 border-t border-plum-purple/10 text-sm text-gray-800 space-y-2">
									{a.extendedInfo.When && <p><strong>When:</strong> {a.extendedInfo.When}</p>}
									{a.extendedInfo.Where && <p><strong>Where:</strong> {a.extendedInfo.Where}</p>}
									{a.extendedInfo.Time && <p><strong>Time:</strong> {a.extendedInfo.Time}</p>}
									{a.extendedInfo.Dress && <p><strong>Dress:</strong> {a.extendedInfo.Dress}</p>}
									{a.extendedInfo.Link && (
										<p>
											<strong>Link:</strong>{' '}
											<a 
												href={a.extendedInfo.Link} 
												target="_blank" 
												rel="noopener noreferrer"
												onClick={(e) => e.stopPropagation()} 
												className="text-plum-purple underline"
											>
												Visit Website
											</a>
										</p>
									)}
									{a.extendedInfo.MoreText && <p className="pt-2 italic leading-relaxed">{a.extendedInfo.MoreText}</p>}
								</div>
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
}
