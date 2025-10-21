import React from 'react';

function buildImageSet(src) {
	// If given a `...-1800.webp`, create a small image-set with 1x/2x and jpg fallback.
	try {
		if (src.endsWith('-1800.webp')) {
			const base = src.replace('-1800.webp', '');
			const webp1x = `${base}-1200.webp`;
			const webp2x = `${base}-1800.webp`;
			const jpg1x = `${base}-1200.jpg`;
			const jpg2x = `${base}-1800.jpg`;
			return `image-set(url('${webp1x}') 1x type('image/webp'), url('${webp2x}') 2x type('image/webp'), url('${jpg1x}') 1x type('image/jpeg'), url('${jpg2x}') 2x type('image/jpeg'))`;
		}
		} catch (e) {
			// ignore parse errors and fall back to plain url()
		}
	// Fallback to plain url()
	return `url(${src})`;
}

// Parallax background divider.
// Notes:
// - iOS Safari does not support background-attachment: fixed. Using bg-fixed on
//   mobile can cause the background to disappear. We default to bg-scroll on
//   small screens and enable bg-fixed from the md breakpoint up.
export default function ParallaxDivider({ imageSrc, height = 'h-64 md:h-80' }) {
	const backgroundImage = buildImageSet(imageSrc);
	return (
		<div
			className={`${height} w-full bg-scroll md:bg-fixed bg-cover bg-center`}
			style={{ backgroundImage }}
			aria-hidden="true"
		/>
	);
}
