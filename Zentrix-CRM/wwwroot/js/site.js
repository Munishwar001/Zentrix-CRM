// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

document.addEventListener("DOMContentLoaded", () => {
	const landingPage = document.querySelector(".landing-page");

	if (!landingPage || !window.gsap) {
		return;
	}

	const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	if (prefersReducedMotion) {
		return;
	}

	if (window.ScrollTrigger) {
		window.gsap.registerPlugin(window.ScrollTrigger);
	}

	const heroTimeline = window.gsap.timeline({ defaults: { ease: "power3.out" } });

	heroTimeline
		.from(".glass-nav", { y: -18, opacity: 0, duration: 0.6 })
		.from(".hero-copy > *", { y: 26, opacity: 0, duration: 0.65, stagger: 0.12 }, "-=0.15")
		.from(".hero-visual", { y: 34, opacity: 0, scale: 0.98, duration: 0.75 }, "-=0.45");

	const revealTargets = [".feature-grid .card", ".steps .step-item", ".pricing-grid .price-card", ".testimonial-grid .quote-card"];

	revealTargets.forEach((selector) => {
		window.gsap.utils.toArray(selector).forEach((element) => {
			window.gsap.from(element, {
				scrollTrigger: {
					trigger: element,
					start: "top 82%",
					toggleActions: "play none none reverse",
				},
				y: 28,
				opacity: 0,
				duration: 0.7,
				ease: "power3.out",
			});
		});
	});

	window.gsap.to(".hero-visual", {
		y: -12,
		duration: 2.8,
		ease: "sine.inOut",
		repeat: -1,
		yoyo: true,
		overwrite: "auto",
	});

});
