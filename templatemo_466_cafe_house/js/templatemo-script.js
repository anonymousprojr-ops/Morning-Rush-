/**
 * Morning Rush responsive interactions.
 * Keeps the original template behavior while improving mobile/tablet UX.
 */
(function ($) {
  'use strict';

  $(function () {
    var $nav = $('.tm-nav');
    var $header = $('.tm-top-header');
    var $toggle = $('.mobile-menu-icon');
    var mobileQuery = window.matchMedia('(max-width: 767px)');

    if ($toggle.length) {
      $toggle.attr({
        role: 'button',
        tabindex: '0',
        'aria-label': 'Open navigation',
        'aria-expanded': 'false'
      });
    }

    function isMobile() {
      return mobileQuery.matches;
    }

    function headerOffset() {
      return $header.outerHeight() || 0;
    }

    function openNav() {
      if (!isMobile()) return;
      $nav.stop(true, true).fadeIn(150);
      $toggle.attr({'aria-expanded': 'true', 'aria-label': 'Close navigation'});
    }

    function closeNav() {
      if (!isMobile()) return;
      $nav.stop(true, true).fadeOut(120);
      $toggle.attr({'aria-expanded': 'false', 'aria-label': 'Open navigation'});
    }

    function toggleNav() {
      if (!isMobile()) return;
      if ($nav.is(':visible')) {
        closeNav();
      } else {
        openNav();
      }
    }

    $toggle.on('click', toggleNav);
    $toggle.on('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleNav();
      }
    });

    function syncNav() {
      if (isMobile()) {
        if (!$toggle.attr('aria-expanded') || $toggle.attr('aria-expanded') === 'false') {
          $nav.hide();
        }
      } else {
        $nav.show();
        $toggle.attr({'aria-expanded': 'false', 'aria-label': 'Open navigation'});
      }
    }

    $(window).on('resize orientationchange', syncNav);
    syncNav();

    // Same-page smooth scrolling with fixed-header compensation.
    $(document).on('click', 'a[href^="#"]', function (event) {
      var hash = this.getAttribute('href');
      if (!hash || hash === '#') return;

      var target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      var targetTop = $(target).offset().top - headerOffset() + 1;
      $('html, body').stop(true).animate({ scrollTop: Math.max(0, targetTop) }, 600, 'swing');

      if (isMobile()) {
        closeNav();
      }

      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });

    // Close mobile navigation when a real page link is selected.
    $nav.on('click', 'a[href]:not([href^="#"])', function () {
      if (isMobile()) closeNav();
    });

    // Remove preloader as soon as the DOM is ready; don't wait for remote images.
    window.requestAnimationFrame(function () {
      document.body.classList.add('loaded');
    });
  });
}(jQuery));
