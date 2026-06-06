jQuery(document).ready(function ($) {
  // Function to initialize custom dropdown for a form.
  function initializeCustomDropdown(formSelector, dropdownSelector, dataKey) {
    const $form = $(formSelector);
    if ($form.length) {
      const $select = $form.find(dropdownSelector);
      if ($select.length) {
        const $ul = $("<ul>", { class: "custom-dropdown-list" });
        const data = drupalSettings.aco[dataKey]; // Fetch relevant data (e.g., topCategories or topCourses).

        if (data && data.length > 0) {
          data.forEach(function (item) {
            const termId = item.category_id;
            const termTitle = item.title;

            const $option = $select.find(`option[value='${termId}']`);
            if ($option.length) {
              const $li = $("<li>", {
                text: termTitle,
                "data-value": termId,
              });

              // Click event to set value and trigger change.
              $li.on("click", function () {
                if (
                  formSelector ==
                  "#views-exposed-form-news-view-news-category-block"
                ) {
                  localStorage.setItem(
                    "news_category_id",
                    $(this).attr("data-value")
                  );
                  window.location.href = "/search-results";
                }

                if (
                  formSelector ==
                  "#views-exposed-form-courses-and-events-courses-block"
                ) {
                  sessionStorage.setItem(
                    "course_type",
                    $(this).attr("data-value")
                  );
                  window.location.href = "/courses-search-results";
                }

                if (
                  formSelector ==
                  "#views-exposed-form-research-view-research-category-block"
                ) {
                  localStorage.setItem(
                    "research_topic",
                    $(this).attr("data-value")
                  );
                  window.location.href = "/research-search-results";
                }

                if (
                  formSelector ==
                  "#views-exposed-form-nvri-publications-research-category-block"
                ) {
                  localStorage.setItem(
                    "nvri_research_topic",
                    $(this).attr("data-value")
                  );
                  window.location.href = "/nvri-research-search-results";
                }

                $select.val(termId).trigger("change");
                $ul.find("li").removeClass("selected");
                $li.addClass("selected");
              });

              $ul.append($li);
            }
          });

          $select.hide().after($ul);
        }

        // Hide "items per page" dropdown if present.
        const $itemsPerPageDiv = $form.find(".js-form-item-items-per-page");
        if ($itemsPerPageDiv.length) {
          $itemsPerPageDiv.hide();
        }
      }
    }
  }

  // Initialize for each form.
  initializeCustomDropdown(
    "#views-exposed-form-news-view-news-category-block",
    "[id^='edit-field-news-category-target-id']",
    "topCategories"
  );

  initializeCustomDropdown(
    "#views-exposed-form-courses-and-events-courses-block",
    "[id^='edit-field-course-type-target-id--2']",
    "topCourses"
  );

  initializeCustomDropdown(
    "#views-exposed-form-research-view-research-category-block",
    "[id^='edit-field-research-target-id']",
    "topResearch"
  );

  initializeCustomDropdown(
    "#views-exposed-form-nvri-publications-research-category-block",
    "[id^='edit-field-research-target-id']",
    "topResearch"
  );

  function wrapCardWithLink(containerClass) {
    $(containerClass).each(function () {
      var card = $(this);
      var link = card.find(".views-field-view-node a");

      if (link.length) {
        var href = link.attr("href");

        var wrapper = $("<a>", {
          href: href,
          class: "card-link-wrapper",
        });

        card.find(".views-view-responsive-grid__item-inner").wrap(wrapper);
      }
    });
  }

  function wrapNVRICardsWithLink() {
    $(".views-view-responsive-grid__item").each(function () {
      var card = $(this);
      var link = card.find("a:contains('View')"); // Find the "View" link

      if (link.length) {
        var href = link.attr("href"); // Get the URL

        // Ensure the wrapper doesn't already exist to avoid duplicate wrapping
        if (!card.find(".card-link-wrapper").length) {
          var wrapper = $("<a>", {
            href: href,
            class: "card-link-wrapper",
            target: "_blank", // Open in a new tab
          });

          // Wrap the inner content with the <a> tag
          card.find(".views-view-responsive-grid__item-inner").wrap(wrapper);
        }
      }
    });
  }

  function reloadScript(scriptSrc) {
    // Remove existing script
    $("script[src*='" + scriptSrc + "']").remove();

    // Create a new script element
    var newScriptTag = document.createElement("script");
    newScriptTag.type = "module";

    // Add cache-busting timestamp to force reload
    newScriptTag.src = scriptSrc + "?v=" + new Date().getTime();

    // Append the new script to the body
    document.body.appendChild(newScriptTag);

}

  if (window.location.pathname === "/news") {
    $(document).ready(function () {
      $("#edit-submit-news-view").attr("type", "button");
      $("#edit-submit-news-view--2").attr("type", "button");
      $("#edit-submit-news-view--2").hide();
      $("#edit-submit-news-view").click(function () {
        var news_title = $("#edit-title").val();
        var news_category_id = $("#edit-field-news-category-target-id").val();
        localStorage.setItem("news_title", news_title);
        localStorage.setItem("news_category_id", news_category_id);
        window.location.href = "/search-results";
      });

      $("#views-exposed-form-news-view-news-category-block").show();

      let hasUpdatedOnLoad = false; // Flag to prevent multiple calls

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Ensure the middle block is hidden if no results are found
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing divider to prevent duplicates
        $(".divider").remove();

        // Create the divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength >= 8) {
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );

          // Determine where to insert the divider
          let targetIndex;
          if (gridItemsLength <= 11) {
            targetIndex = 3;
          } else {
            targetIndex = 7;
          }

          // Insert the divider at the appropriate position
          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          $(".middle-block").hide();
        } else {
          // For less than 8 results, append the divider outside the grid
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          $(".middle-block").hide();
        }
      }

      // Run on page load only once
      if (!hasUpdatedOnLoad) {
        updateMiddleBlockPosition();
        hasUpdatedOnLoad = true;
      }

      // Initial check on page load
      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-news-view-filtered-news .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");

      $(document).ajaxComplete(function () {
        updateMiddleBlockPosition();
        wrapCardWithLink(".views-view-responsive-grid__item");

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-news-view-filtered-news .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-news-view-filtered-news .js-form-item-items-per-page"
          ).show();
        }
      });
    });
  }

  if (window.location.pathname === "/search-results") {
    $(document).ready(function () {
      // Set form values from localStorage and submit
      $("#edit-title--2").val(localStorage.getItem("news_title"));
      $("#edit-field-news-category-target-id--2").val(
        localStorage.getItem("news_category_id")
      );
      $("#edit-submit-news-view--2").click();

      // Clear localStorage after form submission
      localStorage.setItem("news_title", "");
      localStorage.setItem("news_category_id", "");

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Hide the middle block if there are no search results
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing dividers to prevent duplicates
        $(".divider").remove();

        // Create a new divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength > 8) {
          // Determine the middle block position based on the number of results
          const targetIndex = gridItemsLength <= 11 ? 3 : 7;

          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          // Hide all middle blocks and show only the second one
          $(".middle-block").hide();
          $(".middle-block").eq(1).show();
        } else {
          // Append the divider outside the grid for fewer than 8 results
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          // Hide the first middle block
          $(".middle-block").hide();

          // Show all middle-blocks except the first one
          $(".middle-block").not(":first").show();
        }
      }

      function updateSearchHeading() {
        var search_title = $("[data-drupal-selector='edit-title']").val();

        var dropdown_text = $(
          "[data-drupal-selector='edit-field-news-category-target-id'] option:selected"
        ).text();

        var default_title = "Showing All Results";

        if (search_title === "" && dropdown_text === "Category") {
          default_title = "Showing All Results";
        } else if (search_title !== "" && dropdown_text !== "Category") {
          default_title =
            "Showing results for '" +
            search_title +
            "' in '" +
            dropdown_text +
            "'";
        } else if (search_title === "" && dropdown_text !== "Category") {
          default_title = "Showing results for '" + dropdown_text + "'";
          if (dropdown_text === "ACO News") {
            additionalParagraph =
              "Stay up to date with the diverse work of the ACO";
          } else if (dropdown_text === "Patient Stories") {
            additionalParagraph =
              "Discover the impact of our public health optometry care and hear directly from patients.";
          } else if (dropdown_text === "Research News") {
            additionalParagraph =
              "Our research arm, the National Vision Research Institute (NVRI), undertakes internationally recognised research to improve the understanding of vision science and eye care. Keep up to date with their work here.";
          }

          $("#category_paragraph").text(additionalParagraph);

          $("#search-keyword").addClass("text-center");
        } else if (search_title !== "" && dropdown_text === "Category") {
          default_title = "Showing results for '" + search_title + "'";
        }

        // Update the heading immediately
        $("#search_heading_news").text(default_title);
      }

      // Trigger the heading update when the search button is clicked
      $("#views-exposed-form-news-view-all-news-page .js-form-submit").on(
        "click",
        function () {
          updateSearchHeading();
        }
      );

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-news-view-all-news-page .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");


      $(document).ajaxComplete(function () {
        wrapCardWithLink(".views-view-responsive-grid__item");
        updateSearchHeading();
        updateMiddleBlockPosition();

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-news-view-all-news-page .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-news-view-all-news-page .js-form-item-items-per-page"
          ).show();
        }
      });
    });
  }

  if (window.location.pathname === "/courses-and-events") {
    $(document).ready(function () {
      $("#views-exposed-form-courses-and-events-courses-block").show();

      $("#edit-submit-courses-and-events").attr("type", "button");
      $("#edit-submit-courses-and-events--2").attr("type", "button");
      $("#edit-submit-courses-and-events--2").hide();

      $("#edit-submit-courses-and-events").click(function () {
        var course_title = $("#edit-title").val();
        var course_type = $("#edit-field-course-type-target-id").val();
        var delivery_method = $("#edit-field-delivery-method-target-id").val();
        var cpd_type = $("#edit-field-cpd-type-target-id").val();
        var member_exclusive = $("#edit-field-member-exclusive-value").is(
          ":checked"
        );

        sessionStorage.setItem("course_title", course_title);
        sessionStorage.setItem("course_type", course_type);
        sessionStorage.setItem("delivery_method", delivery_method);
        sessionStorage.setItem("cpd_type", cpd_type);
        sessionStorage.setItem("member_exclusive", member_exclusive);
        window.location.href = "/courses-search-results";
      });

      let hasUpdatedOnLoad = false; // Flag to ensure the function runs only once on page load

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Ensure the middle block is hidden if no results are found
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing divider to prevent duplicates
        $(".divider").remove();

        // Create the divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength >= 8) {
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );

          // Determine where to insert the divider
          let targetIndex;
          if (gridItemsLength <= 11) {
            targetIndex = 3;
          } else {
            targetIndex = 7;
          }

          // Insert the divider at the appropriate position
          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          $(".middle-block").hide();
        } else {
          // For less than 8 results, append the divider outside the grid
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          $(".middle-block").hide();
        }
      }

      // Run on page load
      if (!hasUpdatedOnLoad) {
        updateMiddleBlockPosition();
        hasUpdatedOnLoad = true;
      }

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-courses-and-events-filtered-block .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");

      $(document).ajaxComplete(function () {
        updateMiddleBlockPosition();
        wrapCardWithLink(".views-view-responsive-grid__item");

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-courses-and-events-filtered-block .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-courses-and-events-filtered-block .js-form-item-items-per-page"
          ).show();
        }
      });
    });
  }

  if (window.location.pathname === "/courses-search-results") {
    $(document).ready(function () {
      let url = new URL(window.location.href);
      if (url.searchParams.has("field_course_type_target_id")) {
        let courseTypeValue = url.searchParams.get(
          "field_course_type_target_id"
        );

        // Store the value in localStorage
        sessionStorage.setItem("course_type", courseTypeValue);

        // Redirect to clean URL without query parameters
        url.searchParams.delete("field_course_type_target_id");
        window.location.replace(url.pathname + url.search);
        return; // Stop execution after redirection
      }

      $("#edit-title--2").val(sessionStorage.getItem("course_title"));
      $("#edit-field-course-type-target-id--2").val(
        sessionStorage.getItem("course_type")
      );
      $("#edit-field-delivery-method-target-id--2").val(
        sessionStorage.getItem("delivery_method")
      );
      $("#edit-field-cpd-type-target-id--2").val(
        sessionStorage.getItem("cpd_type")
      );

      var memberExclusiveState =
        sessionStorage.getItem("member_exclusive") === "true";
      $("#edit-field-member-exclusive-value--2").prop(
        "checked",
        memberExclusiveState
      );

      $("#edit-submit-courses-and-events--2").click();

      // localStorage.setItem("course_title", "");
      // localStorage.setItem("course_type", "");
      // localStorage.setItem("delivery_method", "");
      // localStorage.setItem("cpd_type", "");
      // localStorage.setItem("member_exclusive", "");

      sessionStorage.removeItem("course_title");
      sessionStorage.removeItem("course_type");
      sessionStorage.removeItem("delivery_method");
      sessionStorage.removeItem("cpd_type");
      sessionStorage.removeItem("member_exclusive");

      // Handle the divider and middle block positioning
      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Hide the middle block if there are no search results
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing dividers to prevent duplicates
        $(".divider").remove();

        // Create a new divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength > 8) {
          // Determine the middle block position based on the number of results
          const targetIndex = gridItemsLength <= 11 ? 3 : 7;

          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          // Hide all middle blocks and show only the second one
          $(".middle-block").hide();
          $(".middle-block").eq(1).show();
        } else {
          // Append the divider outside the grid for fewer than 8 results
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          // Hide the first middle block
          $(".middle-block").hide();

          // Show all middle-blocks except the first one
          $(".middle-block").not(":first").show();
        }
      }
      // Update the search results heading immediately on form submission
      function updateSearchHeading() {
        $(".custom-course-testimonials-block").hide();

        var search_title = $(
          "#views-exposed-form-courses-and-events-all-courses-page"
        )
          .find("[data-drupal-selector='edit-title']")
          .val();
        var course_type = $(
          "#views-exposed-form-courses-and-events-all-courses-page"
        )
          .find(
            "[data-drupal-selector='edit-field-course-type-target-id'] option:selected"
          )
          .text();
        var delivery_method = $(
          "#views-exposed-form-courses-and-events-all-courses-page"
        )
          .find(
            "[data-drupal-selector='edit-field-delivery-method-target-id'] option:selected"
          )
          .text();
        var cpd_type = $(
          "#views-exposed-form-courses-and-events-all-courses-page"
        )
          .find(
            "[data-drupal-selector='edit-field-cpd-type-target-id'] option:selected"
          )
          .text();

        var is_member_exclusive_checked = $(
          "[data-drupal-selector='edit-field-member-exclusive-value']"
        ).is(":checked");

        var default_title = "Showing All Results";

        if (course_type === "Certificate Course") {
          $(".custom-course-testimonials-block").show();
        }

        // Handle combinations of search_title, course_type, delivery_method, and cpd_type
        if (
          search_title === "" &&
          course_type === "Course Type" &&
          delivery_method === "Delivery Method" &&
          cpd_type === "CPD Type" &&
          !is_member_exclusive_checked
        ) {
          // Case: All filters are default
          default_title = "Showing All Results";
        } else if (
          search_title === "" &&
          course_type !== "Course Type" &&
          delivery_method === "Delivery Method" &&
          cpd_type === "CPD Type" &&
          !is_member_exclusive_checked
        ) {
          default_title = "Showing results for '" + course_type + "'";

          if (course_type === "Certificate Course") {
            additionalParagraph =
              "Extend your knowledge and take the next step in your career by specialising through one of our certificate level courses.";
          } else if (course_type === "CPD Events") {
            additionalParagraph =
              "ACO’s dynamic CPD event program brings together the latest evidence-based best practice and provides practical insights to support your skill development.";
          } else if (course_type === "Seminar Series") {
            additionalParagraph =
              "ACO’s Member-exclusive monthly seminar series provides a diverse and variable program of lectures aiming to have you at the peak of your optometric knowledge.";
          } else if (course_type === "Short Course") {
            additionalParagraph =
              "Deepen your knowledge base with a fully online, self-paced short course.";
          }

          $("#category_paragraph").text(additionalParagraph);
          $("#search_heading_news").addClass("text-center");
        } else {
          // General case: Multiple filters are selected
          var conditions = [];

          // Add search_title condition
          if (search_title !== "") {
            conditions.push(" '" + search_title + "'");
          }

          // Add course_type condition
          if (course_type !== "Course Type") {
            conditions.push(" '" + course_type + "'");
          }

          // Add delivery_method condition
          if (delivery_method !== "Delivery Method") {
            conditions.push(" '" + delivery_method + "'");
          }

          // Add cpd_type condition
          if (cpd_type !== "CPD Type") {
            conditions.push(" '" + cpd_type + "'");
          }

          // Add checkbox condition
          if (is_member_exclusive_checked) {
            conditions.push(" Member Exclusive");
          }

          // Construct the default_title from the conditions
          default_title = "Showing results for " + conditions.join(" and ");
        }

        // Update the heading immediately
        $("#search_heading_news").text(default_title);
      }

      // Trigger the heading update when the search button is clicked
      $(
        "#views-exposed-form-courses-and-events-all-courses-page .js-form-submit"
      ).on("click", function () {
        updateSearchHeading();
      });

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-courses-and-events-all-courses-page .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");

      // Listen for Drupal's AJAX 'complete' event to ensure the heading is updated again after content is loaded
      $(document).ajaxComplete(function () {
        updateSearchHeading();
        updateMiddleBlockPosition();
        wrapCardWithLink(".views-view-responsive-grid__item");

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-courses-and-events-all-courses-page .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-courses-and-events-all-courses-page .js-form-item-items-per-page"
          ).show();
        }
      });
    });
  }

  if (window.location.pathname === "/research") {
    $(document).ready(function () {
      $("#views-exposed-form-research-view-research-category-block").show();

      $("#edit-submit-research-view").attr("type", "button");
      $("#edit-submit-research-view--2").attr("type", "button");
      $("#edit-submit-research-view--2").hide();

      $("#edit-submit-research-view").click(function () {
        var research_title = $("#edit-title").val();
        var research_status = $("#edit-field-research-status-target-id").val();
        var research_topic = $("#edit-field-research-target-id").val();
        var researcher_name = $("#edit-field-researcher-target-id").val();

        localStorage.setItem("research_title", research_title);
        localStorage.setItem("research_status", research_status);
        localStorage.setItem("research_topic", research_topic);
        localStorage.setItem("researcher_name", researcher_name);
        window.location.href = "/research-search-results";
      });

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-research-view-filtered-research .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");

      $(document).ajaxComplete(function () {
        wrapCardWithLink(".views-view-responsive-grid__item");

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-research-view-filtered-research .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-research-view-filtered-research .js-form-item-items-per-page"
          ).show();
        }
      });
    });
  }

  if (window.location.pathname === "/research-search-results") {
    $(document).ready(function () {
      // var a1 = $(".tdn-custom-form").html();

      $("#edit-title--2").val(localStorage.getItem("research_title"));
      $("#edit-field-research-status-target-id--2").val(
        localStorage.getItem("research_status")
      );
      $("#edit-field-research-target-id--2").val(
        localStorage.getItem("research_topic")
      );
      $("#edit-field-researcher-target-id--2").val(
        localStorage.getItem("researcher_name")
      );

      $("#edit-submit-research-view--2").click();

      localStorage.setItem("research_title", "");
      localStorage.setItem("research_status", "");
      localStorage.setItem("research_topic", "");
      localStorage.setItem("researcher_name", "");

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Hide the middle block if there are no search results
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing dividers to prevent duplicates
        $(".divider").remove();

        // Create a new divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength > 8) {
          // Determine the middle block position based on the number of results
          const targetIndex = gridItemsLength <= 11 ? 3 : 7;

          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          // Hide all middle blocks and show only the second one
          $(".middle-block").hide();
          $(".middle-block").eq(1).show();
        } else {
          // Append the divider outside the grid for fewer than 8 results
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          // Hide the first middle block
          $(".middle-block").hide();

          // Show all middle-blocks except the first one
          $(".middle-block").not(":first").show();
        }
      }
      function updateSearchHeading() {
        var search_title = $(
          "#views-exposed-form-research-view-research-search-page"
        )
          .find("[data-drupal-selector='edit-title']")
          .val();
        var course_type = $(
          "#views-exposed-form-research-view-research-search-page"
        )
          .find(
            "[data-drupal-selector='edit-field-research-status-target-id'] option:selected"
          )
          .text();
        var delivery_method = $(
          "#views-exposed-form-research-view-research-search-page"
        )
          .find(
            "[data-drupal-selector='edit-field-research-target-id'] option:selected"
          )
          .text();
        var cpd_type = $(
          "#views-exposed-form-research-view-research-search-page"
        )
          .find(
            "[data-drupal-selector='edit-field-researcher-target-id'] option:selected"
          )
          .text();

        var default_title = "Showing All Results";

        if (
          search_title === "" &&
          course_type === "Status" &&
          delivery_method === "Topic" &&
          cpd_type === "Researcher"
        ) {
          default_title = "Showing All Results";
        } else if (
          search_title === "" &&
          course_type === "Status" &&
          delivery_method !== "Topic" &&
          cpd_type === "Researcher"
        ) {
          // Case where only the delivery method is selected
          default_title = "Showing results for '" + delivery_method + "'";

          // Add the additional paragraph
          var additionalParagraph =
            "";
          $("#category_paragraph").text(additionalParagraph);

          // Add the text-center class
          $("#search_heading_news").addClass("text-center");
        } else {
          // Build an array to hold the filter conditions
          var conditions = [];

          // Add search_title condition
          if (search_title !== "") {
            conditions.push(" '" + search_title + "'");
          }

          // Add course_type condition
          if (course_type !== "Status") {
            conditions.push(" '" + course_type + "'");
          }

          // Add delivery_method condition
          if (delivery_method !== "Topic") {
            conditions.push(" '" + delivery_method + "'");
          }

          // Add cpd_type condition
          if (cpd_type !== "Researcher") {
            conditions.push(" '" + cpd_type + "'");
          }

          // Construct the default_title from the conditions
          default_title = "Showing results for" + conditions.join(" and ");
        }

        // Update the heading immediately
        $("#search_heading_news").text(default_title);
      }

      // Trigger the heading update when the search button is clicked
      $(
        "#views-exposed-form-research-view-research-search-page .js-form-submit"
      ).on("click", function () {
        updateSearchHeading();
      });

      function attachDialogListeners() {
        // Open dialog when anchor is clicked
        $(".cta-block a[data-id]").on("click", function (e) {
          e.preventDefault();
          const dialogId = $(this).data("id");
          $(`.dialog[data-id="${dialogId}"]`).show(); // Show the corresponding dialog
        });

        // Close dialog when close button is clicked
        $(".dialog .close-btn").on("click", function (e) {
          e.preventDefault(); // Prevent page reload
          $(this).closest(".dialog").hide(); // Hide the dialog
        });
      }

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-research-view-research-search-page .js-form-item-items-per-page"
        ).hide();
      }

      wrapCardWithLink(".views-view-responsive-grid__item");

      $(document).ajaxComplete(function () {
        // $(".tdn-custom-form").html(a1);

        updateSearchHeading();
        updateMiddleBlockPosition();
        attachDialogListeners();
        wrapCardWithLink(".views-view-responsive-grid__item");

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-research-view-research-search-page .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-research-view-research-search-page .js-form-item-items-per-page"
          ).show();
        }

        // ==================================================================

        reloadScript("https://acoforms.s3.ap-southeast-2.amazonaws.com/tdn-custom-form.js");

        // ==================================================================
      });
    });
  }

  if (window.location.pathname === "/nvri-publications") {
    $(document).ready(function () {
      // var a1 = $(".tdn-custom-form").html();

      $("#views-exposed-form-nvri-publications-research-category-block").show();

      $("#edit-submit-nvri-publications").attr("type", "button");
      $("#edit-submit-nvri-publications--2").attr("type", "button");
      $("#edit-submit-nvri-publications--2").hide();

      $("#edit-submit-nvri-publications").click(function () {
        var nvri_research_title = $("#edit-title").val();
        // var nvri_research_status = $(
        //   "#edit-field-research-status-target-id"
        // ).val();
        var nvri_research_topic = $("#edit-field-research-target-id").val();
        var nvri_researcher_name = $(
          "#edit-field-nvri-researcher-target-id"
        ).val();
        localStorage.setItem("nvri_research_title", nvri_research_title);
        // localStorage.setItem("nvri_research_status", nvri_research_status);
        localStorage.setItem("nvri_research_topic", nvri_research_topic);
        localStorage.setItem("nvri_researcher_name", nvri_researcher_name);
        window.location.href = "/nvri-research-search-results";
      });

      let hasUpdatedOnLoad = false; // Flag to ensure updateMiddleBlockPosition runs once on page load

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Ensure the middle block is hidden if no results are found
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing divider to prevent duplicates
        $(".divider").remove();

        // Create the divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength >= 8) {
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );

          // Determine where to insert the divider
          let targetIndex;
          if (gridItemsLength <= 11) {
            targetIndex = 3;
          } else {
            targetIndex = 7;
          }

          // Insert the divider at the appropriate position
          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          $(".middle-block").hide();
        } else {
          // For less than 8 results, append the divider outside the grid
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          $(".middle-block").hide();
        }
      }

      // Attach dialog listeners
      function attachDialogListeners() {
        // Open dialog when anchor is clicked
        $(".cta-block a[data-id]").on("click", function (e) {
          e.preventDefault();
          const dialogId = $(this).data("id");
          $(`.dialog[data-id="${dialogId}"]`).show(); // Show the corresponding dialog
        });

        // Close dialog when close button is clicked
        $(".dialog .close-btn").on("click", function (e) {
          e.preventDefault(); // Prevent page reload
          $(this).closest(".dialog").hide(); // Hide the dialog
        });
      }

      // Run on page load
      if (!hasUpdatedOnLoad) {
        updateMiddleBlockPosition();
        hasUpdatedOnLoad = true;
        attachDialogListeners();
      }

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-nvri-publications-filtered-research .js-form-item-items-per-page"
        ).hide();
      }

      reloadScript("https://acoforms.s3.ap-southeast-2.amazonaws.com/tdn-custom-form.js");

      wrapNVRICardsWithLink();


      $(document).ajaxComplete(function () {
        // $(".tdn-custom-form").html(a1);
        updateMiddleBlockPosition();
        attachDialogListeners();
        wrapNVRICardsWithLink();

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-nvri-publications-filtered-research .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-nvri-publications-filtered-research .js-form-item-items-per-page"
          ).show();
        }

        // ==================================================================

        reloadScript("https://acoforms.s3.ap-southeast-2.amazonaws.com/tdn-custom-form.js");

        // ==================================================================
      });
    });
  }

  if (window.location.pathname === "/nvri-research-search-results") {
    $(document).ready(function () {
      // var a1 = $(".tdn-custom-form").html();

      $("#edit-title--2").val(localStorage.getItem("nvri_research_title"));
      // $("#edit-field-research-status-target-id--2").val(
      //   localStorage.getItem("nvri_research_status")
      // );
      $("#edit-field-research-target-id--2").val(
        localStorage.getItem("nvri_research_topic")
      );
      $("#edit-field-nvri-researcher-target-id--2").val(
        localStorage.getItem("nvri_researcher_name")
      );

      $("#edit-submit-nvri-publications--2").click();

      localStorage.setItem("nvri_research_title", "");
      // localStorage.setItem("nvri_research_status", "");
      localStorage.setItem("nvri_research_topic", "");
      localStorage.setItem("nvri_researcher_name", "");

      function updateMiddleBlockPosition() {
        const gridItems = $(".views-view-responsive-grid__item");
        const gridItemsLength = gridItems.length;

        // Hide the middle block if there are no search results
        if (gridItemsLength === 0) {
          $(".middle-block").hide();
          $(".divider").remove();
          return;
        }

        // Check if pagination is present
        const isPaginationVisible =
          $(".courses-collection-block .pager").length > 0;
        if (isPaginationVisible) {
          $(".courses-collection-block").addClass("has-pagination");
        } else {
          $(".courses-collection-block").removeClass("has-pagination");
        }

        // Remove any existing dividers to prevent duplicates
        $(".divider").remove();

        // Create a new divider element
        const divider = document.createElement("div");
        divider.classList.add("divider");
        divider.innerHTML = $(".middle-block").html();

        if (gridItemsLength > 8) {
          // Determine the middle block position based on the number of results
          const targetIndex = gridItemsLength <= 11 ? 3 : 7;

          const targetItem = gridItems.get(targetIndex);
          targetItem.parentNode.insertBefore(divider, targetItem.nextSibling);

          // Hide all middle blocks and show only the second one
          $(".middle-block").hide();
          $(".middle-block").eq(1).show();
        } else {
          // Append the divider outside the grid for fewer than 8 results
          const gridContainer = document.querySelector(
            ".views-view-responsive-grid"
          );
          gridContainer.parentNode.appendChild(divider);

          // Hide the first middle block
          $(".middle-block").hide();

          // Show all middle-blocks except the first one
          $(".middle-block").not(":first").show();
        }
      }

      function updateSearchHeading() {
        var search_title = $(
          "#views-exposed-form-nvri-publications-research-search-page"
        )
          .find("[data-drupal-selector='edit-title']")
          .val();
        // var course_type = $(
        //   "#views-exposed-form-nvri-publications-research-search-page"
        // )
        //   .find(
        //     "[data-drupal-selector='edit-field-research-status-target-id'] option:selected"
        //   )
        //   .text();
        var delivery_method = $(
          "#views-exposed-form-nvri-publications-research-search-page"
        )
          .find(
            "[data-drupal-selector='edit-field-research-target-id'] option:selected"
          )
          .text();
        var cpd_type = $(
          "#views-exposed-form-nvri-publications-research-search-page"
        )
          .find(
            "[data-drupal-selector='edit-field-nvri-researcher-target-id'] option:selected"
          )
          .text();

        var default_title = "Showing All Results";

        if (
          search_title === "" &&
          // course_type === "Status" &&
          delivery_method === "Topic" &&
          cpd_type === "Researcher"
        ) {
          default_title = "Showing All Results";
        } else if (
          search_title === "" &&
          // course_type === "Status" &&
          delivery_method !== "Topic" &&
          cpd_type === "Researcher"
        ) {
          // Case where only the delivery method is selected
          default_title = "Showing results for '" + delivery_method + "'";

          // Add the additional paragraph
          var additionalParagraph =
            "";
          $("#category_paragraph").text(additionalParagraph);

          // Add the text-center class
          $("#search_heading_news").addClass("text-center");
        } else {
          // Build an array to hold the filter conditions
          var conditions = [];

          // Add search_title condition
          if (search_title !== "") {
            conditions.push(" '" + search_title + "'");
          }

          // Add course_type condition
          // if (course_type !== "Status") {
          //   conditions.push(" '" + course_type + "'");
          // }

          // Add delivery_method condition
          if (delivery_method !== "Topic") {
            conditions.push(" '" + delivery_method + "'");
          }

          // Add cpd_type condition
          if (cpd_type !== "Researcher") {
            conditions.push(" '" + cpd_type + "'");
          }

          // Construct the default_title from the conditions
          default_title = "Showing results for" + conditions.join(" and ");
        }

        // Update the heading immediately
        $("#search_heading_news").text(default_title);
      }

      // Trigger the heading update when the search button is clicked
      $(
        "#views-exposed-form-nvri-publications-research-search-page .js-form-submit"
      ).on("click", function () {
        updateSearchHeading();
      });

      function attachDialogListeners() {
        // Open dialog when anchor is clicked
        $(".cta-block a[data-id]").on("click", function (e) {
          e.preventDefault();
          const dialogId = $(this).data("id");
          $(`.dialog[data-id="${dialogId}"]`).show(); // Show the corresponding dialog
        });

        // Close dialog when close button is clicked
        $(".dialog .close-btn").on("click", function (e) {
          e.preventDefault(); // Prevent page reload
          $(this).closest(".dialog").hide(); // Hide the dialog
        });
      }

      if ($(".no-result-found").length > 0) {
        $(
          "#views-exposed-form-nvri-publications-research-search-page .js-form-item-items-per-page"
        ).hide();
      }

      wrapNVRICardsWithLink();


      // Listen for Drupal's AJAX 'complete' event to ensure the heading is updated again after content is loaded
      $(document).ajaxComplete(function () {
        // $(".tdn-custom-form").html(a1);

        updateSearchHeading();
        updateMiddleBlockPosition();
        attachDialogListeners();
        wrapNVRICardsWithLink();

        if ($(".no-result-found").length > 0) {
          $(
            "#views-exposed-form-nvri-publications-research-search-page .js-form-item-items-per-page"
          ).hide();
        } else {
          $(
            "#views-exposed-form-nvri-publications-research-search-page .js-form-item-items-per-page"
          ).show();
        }

        // ==================================================================

        reloadScript("https://acoforms.s3.ap-southeast-2.amazonaws.com/tdn-custom-form.js");

        // ==================================================================
      });
    });
  }
});
