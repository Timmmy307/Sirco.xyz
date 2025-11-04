document.addEventListener('DOMContentLoaded', function () {
	// mobile nav toggle
	var toggle = document.querySelector('.nav-toggle');
	var nav = document.querySelector('.nav');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			nav.classList.toggle('open');
		});
	}

	// copy buttons
	document.querySelectorAll('button[data-copy]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var selector = btn.getAttribute('data-copy');
			var el = document.querySelector(selector);
			if (!el) return;
			var text = el.textContent.trim();
			navigator.clipboard?.writeText(text).then(function () {
				var orig = btn.textContent;
				btn.textContent = 'Copied!';
				setTimeout(function () { btn.textContent = orig; }, 1500);
			}).catch(function () {
				alert('Copy failed — select and copy manually: ' + text);
			});
		});
	});
});
