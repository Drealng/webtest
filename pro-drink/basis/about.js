// Show a welcome message on page load
document.addEventListener('DOMContentLoaded', function() {
    // Welcome alert for About page
    if (document.body.classList.contains('about-page')) {
        setTimeout(function() {
            alert('Welcome to NG Soft Drinks - Learn more about us!');
        }, 500);
    }

    // Highlight payment option on click
    document.querySelectorAll('section div').forEach(function(option) {
        option.addEventListener('click', function() {
            option.style.boxShadow = '0 4px 16px #ffb300';
            option.style.transform = 'scale(1.05)';
            setTimeout(function() {
                option.style.boxShadow = '';
                option.style.transform = '';
            }, 800);
        });
    });

    // Highlight team member on click
    document.querySelectorAll('.team-member').forEach(function(member) {
        member.addEventListener('click', function() {
            member.style.background = '#ffe0b2';
            member.style.boxShadow = '0 4px 16px #ffb300';
            setTimeout(function() {
                member.style.background = '';
                member.style.boxShadow = '';
            }, 800);
        });
    });

    // Show fun fact on logo hover
    var logo = document.querySelector('header img');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            logo.title = "Fun Fact: NG Soft Drinks started with just 3 flavors!";
        });
    }

    // Smooth scroll to payment section
    var paymentBtn = document.getElementById('scroll-to-payment');
    var paymentSection = document.querySelector('section');
    if (paymentBtn && paymentSection) {
        paymentBtn.addEventListener('click', function() {
            paymentSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
});

<button id="scroll-to-payment">See Payment Options</button>