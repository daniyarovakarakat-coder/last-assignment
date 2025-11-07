$(document).ready(function() {
  // Fade-in effect on scroll
  function revealOnScroll() {
    $('.fade-section').each(function() {
      const top = $(this).offset().top;
      const scroll = $(window).scrollTop();
      const windowHeight = $(window).height();
      if (scroll + windowHeight - 100 > top) {
        $(this).addClass('visible');
      }
    });
  }
  revealOnScroll();
  $(window).on('scroll', revealOnScroll);

  // Quote modal form (just alert)
  $('#quoteForm').on('submit', function(e) {
    e.preventDefault();
    alert('Your quote request has been sent!');
    $('#quoteModal').modal('hide');
  });

  // Contact form validation
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();
    const name = $(this).find('input[type="text"]').val().trim();
    const email = $(this).find('input[type="email"]').val().trim();
    const message = $(this).find('textarea').val().trim();

    if (!name || !email || !message) {
      $('#formMessage').removeClass('d-none alert-success').addClass('alert alert-danger').text('Please fill in all fields.');
    } else {
      $('#formMessage').removeClass('d-none alert-danger').addClass('alert alert-success').text('Message sent successfully!');
      $(this)[0].reset();
    }
  });
});
