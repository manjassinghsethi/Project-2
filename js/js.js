$(document).on("ready", function () {
  $modal = $(".modal-frame");
  $overlay = $(".modal-overlay");

  // Reset modal state after animation ends
  $modal.bind(
    "webkitAnimationEnd oanimationend msAnimationEnd animationend",
    function (e) {
      if ($modal.hasClass("state-leave")) {
        $modal.removeClass("state-leave");
      }
    }
  );

  // Close modal
  $(".close").on("click", function () {
    $overlay.removeClass("state-show");
    $modal.removeClass("state-appear").addClass("state-leave");
  });

  // Open modal when clicking link
  $(".open-link").on("click", function (e) {
    e.preventDefault(); // stop link from jumping
    $overlay.addClass("state-show");
    $modal.removeClass("state-leave").addClass("state-appear");
  });
});