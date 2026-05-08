// clear session storage when user logs out
$(document).ready(function () {
  $("#logout-button").click(function () {
    window.sessionStorage.clear();
  });
});
