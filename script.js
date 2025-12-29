// Simple 3D effect on hover for the watch image
const watchImage = document.querySelector('.watch-image');

watchImage.addEventListener('mouseenter', () => {
    watchImage.style.transform = 'rotateY(15deg) scale(1.05)';
    watchImage.style.transition = 'transform 0.3s ease';
});

watchImage.addEventListener('mouseleave', () => {
    watchImage.style.transform = 'rotateY(0deg) scale(1)';
});

// CTA button click event
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    alert('شكراً لاهتمامك! سيتم توجيهك إلى صفحة الطلب قريباً.');
});
