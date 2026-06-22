
// Open WhatsApp chat to +91 9176364907 when the form is submitted
document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('msg') || document.getElementById('contactForm');
	if (!form) return;

	form.addEventListener('submit', (e) => {
		e.preventDefault();

		const emailEl = document.getElementById('userEmail') || document.getElementById('email');
		const messageEl = document.getElementById('userMessage') || document.getElementById('message');

		const fromEmail = emailEl ? emailEl.value.trim() : '';
		const message = messageEl ? messageEl.value.trim() : '';

		if (!message) {
			alert('Please enter a message before sending.');
			return;
		}

		// Build message text
		let text = '';
		if (fromEmail) text += 'From: ' + fromEmail + '\n';
		text += message;

		// WhatsApp number: +91 9176364907 -> use digits only for wa.me
		const phoneDigits = '919176364907';
		const encoded = encodeURIComponent(text);

		// Prefer app scheme on mobile, fallback to web (wa.me) on desktop
		const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
		const appUrl = `whatsapp://send?phone=${phoneDigits}&text=${encoded}`;
		const webUrl = `https://wa.me/${phoneDigits}?text=${encoded}`;

		const tryOpen = (url, fallbackUrl) => {
			// try opening in new tab/window
			const win = window.open(url, '_blank');
			if (!win) {
				// popup blocked - navigate the current window
				window.location.href = url;
			}
			// if mobile and app fails, attempt web fallback after a short delay
			if (isMobile && fallbackUrl) {
				setTimeout(() => {
					// open web fallback
					window.open(fallbackUrl, '_blank');
				}, 800);
			}
		};

		if (isMobile) {
			tryOpen(appUrl, webUrl);
		} else {
			tryOpen(webUrl);
		}
	});
});
