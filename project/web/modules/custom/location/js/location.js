(function ($) {
    $(document).ready(function () {
        console.log("here in the ajax");

        let selectedServices = []; // State to store selected services

        // Fetch the data from the endpoint
        $.ajax({
            url: '/locations',
            type: 'GET',
            dataType: 'json',
            success: function (response) {
                console.log('API Response:', response);  // Log the response to check its structure

                if (response && response.services.length > 0) {
                    // Append services to the filters
                    response.services.forEach(function (service, index) {
                        var serviceCheckboxHtml = `
                            <div class="custom-checkbox">
                                <input type="checkbox" class="service-filter" data-index="${index}" data-service-title="${escapeHtml(service.Service_title)}" id="service${index}">
                                <label for="service${index}">${escapeHtml(service.Service_title)}</label>
                            </div>
                        `;
                        $('.services-selectors .checkboxes-wrap').append(serviceCheckboxHtml);
                    });

                    // Monitor checkbox changes
                    $('.services-selectors').on('change', '.service-filter', function () {
                        updateSelectedServices(response); // Update selected services
                    });

                    // Handle "Apply Filters" button click
                    $('.btn-primary').on('click', function (e) {
                        e.preventDefault();
                        applyFilters(response); // Apply filters
                    });

                    // Populate the "Showing" dropdown
                    updateCategorySelector(response);

                    // Initially populate the locations list
                    updateLocationsList(getAllLocations(response), response); // Pass response here
                } else {
                    $('.locations-list').append('<p>No services available.</p>');
                    $('#category-selector').append('<option value="0">No locations available</option>');
                }
            },
            error: function () {
                $('.locations-list').append('<p>There was an error fetching the locations. Please try again later.</p>');
                $('#category-selector').append('<option value="0">Error fetching locations</option>');
            }
        });

        // Update selected services based on checkbox changes
        function updateSelectedServices(response) {
            selectedServices = [];
            $('.service-filter:checked').each(function () {
                const serviceIndex = $(this).data('index');
                selectedServices.push(response.services[serviceIndex]);
            });
        }

        // Apply filters based on selected services
        function applyFilters(response) {
            const filteredLocations = selectedServices.length > 0
                ? getFilteredLocations(selectedServices)
                : getAllLocations(response);

            updateLocationsList(filteredLocations, response);
        }

        // Get locations matching selected services
        function getFilteredLocations(selectedServices) {
            const filteredLocations = [];

            selectedServices.forEach(function (service) {
                service.Referenced_locations.forEach(function (locationTitle) {
                    if (!filteredLocations.includes(locationTitle)) {
                        filteredLocations.push(locationTitle);
                    }
                });
            });

            return filteredLocations;
        }

        // Get all unique locations
        function getAllLocations(response) {
            const allLocations = [];

            response.services.forEach(function (service) {
                service.Referenced_locations.forEach(function (locationTitle) {
                    if (!allLocations.includes(locationTitle)) {
                        allLocations.push(locationTitle);
                    }
                });
            });

            console.log('All Locations:', allLocations);  // Debugging: log all locations
            return allLocations;
        }

        // Update the locations list in the UI
        function updateLocationsList(locations, response) {
            console.log('Filtered Locations:', locations);  // Debugging: log filtered locations
            $('.locations-list').empty();

            if (locations.length > 0) {
                locations.forEach(function (locationTitle) {
                    const location = getLocationDetails(locationTitle, response); // Retrieve location data
                    if (location) {
                        const locationHtml = `
                            <div class="location-item flex-column-start">
                                <h4 class="heading24">${escapeHtml(location.title)}</h4>
                                <address class="address pin">${escapeHtml(location.address)}</address>
                                <div class="hours-group time flex-column">
                                    ${removeHtmlTags(location.opening_hours)}
                                </div>
                                <p>${removeHtmlTags(location.description)}</p>
                                <a href="${escapeHtml(location.url)}" class="btn btn-primary">View Location</a>
                            </div>
                        `;
                        $('.locations-list').append(locationHtml);
                    } else {
                        $('.locations-list').append('<p>Location not found for: ' + escapeHtml(locationTitle) + '</p>');
                    }
                });
            } else {
                $('.locations-list').append('<p>No locations available for the selected services.</p>');
            }
        }

        // Get the location details based on the title
        function getLocationDetails(locationTitle, response) {
            // Check if locations field exists and is an array
            if (response && Array.isArray(response.locations)) {
                const location = response.locations.find(function (loc) {
                    return loc.title === locationTitle;
                });
                return location || null;  // Return null if location is not found
            }
            console.error('Locations field is missing or not an array in response:', response);
            return null;  // Return null if no locations found
        }

        // Update the category selector dropdown
        function updateCategorySelector(response) {
            $('#category-selector').empty();

            // Append a default option
            $('#category-selector').append('<option value="0">Select a location</option>');

            // Add each unique location title as a new option
            const allLocations = getAllLocations(response);
            allLocations.forEach(function (location, index) {
                const optionHtml = `
                    <option value="${index + 1}">${escapeHtml(location)}</option>
                `;
                $('#category-selector').append(optionHtml);
            });
        }

        // Escape HTML to prevent XSS
        function escapeHtml(str) {
            const element = document.createElement("div");
            if (str) {
                element.innerText = str;
                element.textContent = str;
            }
            return element.innerHTML;
        }

        // Remove HTML tags from a string
        function removeHtmlTags(str) {
            return str.replace(/<[^>]*>/g, '');  // Regular expression to remove HTML tags
        }
    });
})(jQuery);
