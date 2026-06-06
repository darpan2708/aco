jQuery(document).ready(function ($) {
  var $container = $("#home-course-search");
  var userInteracted = false; 

  if ($container.length) {
    function applyCustomStyling() {
      var $courseItems = $container.find(".views-row");
      var $parentWrapper = $container.find(".course-results-parent");

      if ($parentWrapper.length === 0) {
        $courseItems
          .addClass("course-result-item")
          .wrapAll("<div class='course-results-parent'></div>");
        $parentWrapper = $container.find(".course-results-parent");
      }

      var $input = $container.find(
        "#views-exposed-form-courses-and-events-home-search [id^='edit-title']"
      );

      $parentWrapper.hide();

      $input.on("focus", function () {
        userInteracted = true; 
        $parentWrapper.show();
      });

      $input.on("blur", function () {
        if (!$parentWrapper.is(":hover") && $input.val() === "") {
          $parentWrapper.hide();
        }
      });

      $input.on("input", function () {
        if ($input.val() !== "") {
          $parentWrapper.show();
        } else if (!$input.is(":focus")) {
          $parentWrapper.hide();
        }
      });

      // Allow default Views submit on Enter
      $input.on("keydown", function (e) {
        if (e.key === "Enter") {
          userInteracted = true;
          performSearch($input.val()); 
          return true; 
        }
      });

      var $form = $container.find(
        "#views-exposed-form-courses-and-events-home-search"
      );

      $form.on("submit", function (e) {
        userInteracted = true;
        performSearch($input.val());
      });

      // Show all items but limit to top 5 by default
      $courseItems.each(function (index) {
        if (index < 5) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });

      $("#views-exposed-form-courses-and-events-home-search .js-form-submit").on(
        "click",
        function (event) {
          userInteracted = true;
          var $input = $("#views-exposed-form-courses-and-events-home-search [id^='edit-title']");
          performSearch($input.val());

          setTimeout(function () {
            $input.focus();
          }, 100);
        }
      );
    }

    function performSearch(query) {
      console.log("Searching for:", query);

      var $container = $("#home-course-search");
      var $results = $container.find(".views-row");

      // Filter results based on search query
      var $filteredResults = $results.filter(function () {
        return $(this).text().toLowerCase().includes(query.toLowerCase());
      });

      // Hide all results first
      $results.hide();

      // Show only the top 5 results
      $filteredResults.slice(0, 5).show();

      var $parentWrapper = $container.find(".course-results-parent");

      // Show wrapper only if there are visible results
      if ($filteredResults.length > 0) {
        $parentWrapper.show();
      } else {
        $parentWrapper.hide();
      }
    }

    applyCustomStyling();

    $(document).ajaxComplete(function () {
      var $input = $("#views-exposed-form-courses-and-events-home-search [id^='edit-title']");
      var inputValue = $input.val(); 
      applyCustomStyling();

      setTimeout(function () {
        var $newInput = $("#views-exposed-form-courses-and-events-home-search [id^='edit-title']");
        $newInput.val(inputValue);

        // Only apply focus if the user had interacted before
        if (userInteracted) {
          $newInput.focus();

          // Move cursor to the end of the text
          var length = $newInput.val().length;
          $newInput[0].setSelectionRange(length, length);
        }
      }, 100);
    });
  }
});
