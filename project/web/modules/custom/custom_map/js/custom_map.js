(function ($, Drupal, drupalSettings) {
  Drupal.behaviors.customMap = {
    attach: function (context, settings) {
      if (context === document) {
        
        function createCustomMarker(title) {
          const markerDiv = document.createElement("div");
          markerDiv.className = "custom-marker";
          markerDiv.innerHTML = `
            <div class="marker-icon">
              <img src="/sites/clinical_site/files/2025-02/marker.png" alt="marker">
            </div>
          `;
          return markerDiv;
        }

        if (drupalSettings.custom_map) {
          // console.log("JS loaded for single location");
          if ($('#map', context).length && typeof google !== 'undefined') {
            let lat = parseFloat(drupalSettings.custom_map.latitude);
            let lng = parseFloat(drupalSettings.custom_map.longitude);
            let title = drupalSettings.custom_map.title;
            var map = new google.maps.Map(document.getElementById('map'), {
              center: { lat: lat, lng: lng },
              zoom: 12,
              mapId: '4504f8b37365c3d0'
            });
            new google.maps.marker.AdvancedMarkerElement({
              position: { lat: lat, lng: lng },
              map: map,
              title: title,
              content: createCustomMarker(title),
            });
          }

        } else {
          // console.log("JS loaded for multiple location");
          if ($('#map', context).length && typeof google !== 'undefined') {
            let lat = parseFloat(drupalSettings.custom_map_all.locations[0].lat);
            let lng = parseFloat(drupalSettings.custom_map_all.locations[0].lng);
            var locations = [];

            if (drupalSettings.custom_map_all && drupalSettings.custom_map_all.locations) {
              $.each(drupalSettings.custom_map_all.locations, function (index, location) {
                var lat = parseFloat(location.lat);
                var lng = parseFloat(location.lng);
                locations.push({
                  lat: lat,
                  lng: lng,
                  title: location.title,
                  desc: location.desc,
                  address: location.address,
                  email: location.email,
                  phone: location.phone,
                  link: location.link,
                  link_title: location.link_title
                });
              });
            }

            var map = new google.maps.Map(document.getElementById('map'), {
              center: { lat: lat, lng: lng },
              zoom: 10,
              mapId: '4504f8b37365c3d0'
            });

            let markers = [];

            function addMarker(lat, lng, title) {

                let marker = new google.maps.marker.AdvancedMarkerElement({
                    position: { lat: lat, lng: lng },
                    map: map,
                    title: title,
                    content: createCustomMarker(title),
                });

                markers.push(marker);
            }

            function clearMarkers() {
                for (let i = 0; i < markers.length; i++) {
                    markers[i].setMap(null);
                }
                markers = [];
            }

            function allLocations() {
              locations.forEach(location => {
                const marker = new google.maps.marker.AdvancedMarkerElement({
                  position: { lat: location.lat, lng: location.lng },
                  map: map,
                  title: location.title,
                  content: createCustomMarker(location.title),
                });
                markers.push(marker);

                const infoWindow = new google.maps.InfoWindow({
                  content: `<div class="location-marker-title-body"><label class="location-marker-title">${location.title}</label></div>`,
                  disableAutoPan: true,
                });
              
                google.maps.event.addListener(marker, 'click', () => {
                  map.setCenter({ lat: marker.position.lat, lng: marker.position.lng });
                  map.setZoom(13);

                  
                  title = location.title;
                  phone = location.phone;
                  email = location.email;
                  link_title = location.link_title;
                  link = location.link;
                  address = location.address;
                  desc = location.desc;
              
              
                  const specificMarker = markers.find(marker => 
                    marker.position.lat === lat && marker.position.lng === lng
                  ); 
    
                  if (specificMarker) {
                    if (currentInfoWindow) {
                      currentInfoWindow.close();
                    }
    
                    const infoWindow = new google.maps.InfoWindow({
                      content: `<div class="location-title-body"><label class="location-title">${title}</label></div>`,
                      disableAutoPan: true,
                    });
    
                    infoWindow.open(map, marker);

                    currentInfoWindow = infoWindow;
                  }
    
                  $('#detailed-title').text(title);
                  $('#detailed-phone').text(phone);
                  $('#detailed-email').text(email);
                  $('#detailed-address').text(address);
                  $('#detailed-desc').html(desc);
    
                  if(address && address !== ''){
                    $('#detailed-address').show();
                  } else {
                      $('#detailed-address').hide();
                  }
    
                  if(desc && desc !== ''){
                    $('#detailed-desc').show();
                  } else {
                      $('#detailed-desc').hide();
                  }
    
                  if(title && title !== ''){
                      $('#detailed-title').show();
                  } else {
                      $('#detailed-title').hide();
                  }
    
                  if (phone && phone !== '') {
                      $('#detailed-phone').show();
                  } else {
                      $('#detailed-phone').hide();
                  }
    
                  if (email && email !== '') {
                      $('#detailed-email').show();
                  } else {
                      $('#detailed-email').hide();
                  }
    
                  if (link_title && link && link_title !== '') {
                      $('#detailed-link').show();
                      $('#detailed-link').text(link_title);
                      $('#detailed-link').attr('href', link);
                  } else {
                      $('#detailed-link').hide();
                  }

                  $(".location-item .btn").parents('.finder-group').find('.location-detail-wrap').animate({
                    left: 0
                  });
                });
              });
            }

            allLocations();   
            
            // ==========================================================================

            $("#map-reset-button").click(function() {
              $("#location-search").val("");
              // $("#location-search-form").submit(); 
              $("#location-validation").hide();
              allLocations();
              let all_locations = ``;

              $('#locations_all').empty();
              
              locations.forEach(location => {
                all_locations += `<div class="location-item flex-column-start">
                                    <h4 id="location_heading" class="heading24">${location.title}</h4>
                                    <address id="location_adress" class="address pin">${location.address}</address>
                                    <span id="location_phone" class="phone">${location.phone}</span>
                                    ${location.email ? `<span id="location_email" class="email">${location.email}</span>` : ``} 
                                    <a data-desc="${location.desc}" data-address="${location.address}" data-title="${location.title}" data-phone="${location.phone}" data-link-title="${location.link_title}" data-link="${location.link}" data-email="${location.email}"  data-lat="${location.lat}" data-lng="${location.lng}" class="btn btn-primary view_location">View Location</a>
                                  </div>`;
              });
              
              $('#locations_all').append(all_locations);

              map.setCenter({ lat: locations[0].lat, lng: locations[0].lng });
              map.setZoom(10);
              
          });

            // ==========================================================================


            var ac = new google.maps.places.Autocomplete(
              (document.getElementById('location-search')), {
                types: ['(cities)'],
                componentRestrictions: {
                  country: 'AU'
                }
              });
          
            ac.addListener('place_changed', function() {
              var place = ac.getPlace();
              if (!place.geometry) {
                window.alert("No details available for input: '" + place.name + "'");
                return;
              }

              var searchedLat = place.geometry.location.lat();
              var searchedLng = place.geometry.location.lng();
              var searchedLocation = new google.maps.LatLng(searchedLat, searchedLng);

              var sortedLocations = locations.map(location => {
                var markerPosition = new google.maps.LatLng(location.lat, location.lng);
                var distance = google.maps.geometry.spherical.computeDistanceBetween(searchedLocation, markerPosition);
                return { location, distance };
              });

              sortedLocations.sort((a, b) => a.distance - b.distance);

              var closestLocations = sortedLocations.slice(0, 2);

              $('#locations_all').empty();

              clearMarkers();
              
              map.setCenter({ lat: closestLocations[0].location.lat, lng: closestLocations[0].location.lng });
              map.setZoom(13);

              let location_items = ``;
              
              closestLocations.forEach(location => {
                location_items += `<div class="location-item flex-column-start">
                                    <h4 id="location_heading" class="heading24">${location.location.title}</h4>
                                    <address id="location_adress" class="address pin">${location.location.address}</address>
                                    <span id="location_phone" class="phone">${location.location.phone}</span>
                                    ${location.location.email ? `<span id="location_email" class="email">${location.location.email}</span>` : ``}
                                    <a data-desc="${location.location.desc}" data-address="${location.location.address}" data-title="${location.location.title}" data-phone="${location.location.phone}" data-link-title="${location.location.link_title}" data-link="${location.location.link}" data-email="${location.location.email}"  data-lat="${location.location.lat}" data-lng="${location.location.lng}" class="btn btn-primary view_location">View Location</a>
                                  </div>`;

                const marker = new google.maps.marker.AdvancedMarkerElement({
                  position: { lat: location.location.lat, lng: location.location.lng },
                  map: map,
                  title: location.title,
                  content: createCustomMarker(location.title),
                });
                markers.push(marker);
              });
              
              $('#locations_all').append(location_items);

              $('#location-search').on('blur', function () {
                if($('#location-search').val() == '') {
                  allLocations();
                  
                  let all_locations = ``;
                  $('#locations_all').empty();

                  locations.forEach(location => {
                    all_locations += `<div class="location-item flex-column-start">
                                        <h4 id="location_heading" class="heading24">${location.title}</h4>
                                        <address id="location_adress" class="address pin">${location.address}</address>
                                        <span id="location_phone" class="phone">${location.phone}</span>
                                        ${location.email ? `<span id="location_email" class="email">${location.email}</span>` : ``} 
                                        <a data-desc="${location.desc}" data-address="${location.address}" data-title="${location.title}" data-phone="${location.phone}" data-link-title="${location.link_title}" data-link="${location.link}" data-email="${location.email}"  data-lat="${location.lat}" data-lng="${location.lng}" class="btn btn-primary view_location">View Location</a>
                                      </div>`;
                  });
                  
                  $('#locations_all').append(all_locations);

                  map.setCenter({ lat: locations[0].lat, lng: locations[0].lng });
                  map.setZoom(10);
                }
              });
            });

            function getDistance(lat1, lng1, lat2, lng2) {
              const R = 6371;
              const dLat = (lat2 - lat1) * Math.PI / 180;
              const dLng = (lng2 - lng1) * Math.PI / 180;
              const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
              const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
              return R * c;
            }
            
            $('#current-location').on('click', function () {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function (position) {
                  const userLat = position.coords.latitude;
                  const userLng = position.coords.longitude;
            
                  const nearbyLocations = locations
                    .map(location => ({
                      ...location,
                      distance: getDistance(userLat, userLng, location.lat, location.lng)
                    }))
                    .filter(location => location.distance <= 50)
                    .sort((a, b) => a.distance - b.distance); 

                  const nearLocations = nearbyLocations.slice(0, 2);
                  
                  if (nearLocations.length > 0) {
                    map.setCenter({ lat: nearLocations[0].lat, lng: nearLocations[0].lng });
                    map.setZoom(11);
                  }
                  
                  $('#locations_all').empty();

                  clearMarkers();

                  let location_items = ``;
                  
                  nearLocations.forEach(location => {
                    location_items += `<div class="location-item flex-column-start">
                                        <h4 id="location_heading" class="heading24">${location.title}</h4>
                                        <address id="location_adress" class="address pin">${location.address}</address>
                                        <span id="location_phone" class="phone">${location.phone}</span>
                                        ${location.email ? `<span id="location_email" class="email">${location.email}</span>` : ``}
                                        <a data-desc="${location.desc}" data-address="${location.address}" data-title="${location.title}" data-phone="${location.phone}" data-link-title="${location.link_title}" data-link="${location.link}" data-email="${location.email}"  data-lat="${location.lat}" data-lng="${location.lng}" class="btn btn-primary view_location">View Location</a>
                                      </div>`;

                    const marker = new google.maps.marker.AdvancedMarkerElement({
                      position: { lat: location.lat, lng: location.lng },
                      map: map,
                      title: location.title,
                      content: createCustomMarker(location.title),
                    });
                    markers.push(marker);
                  });
                  
                  $('#locations_all').append(location_items);
                  
                }, function () {
                  alert("Geolocation failed or is not supported by your browser.");
                });
              } else {
                alert("Geolocation is not supported by your browser.");
              }
            });            

            $('.filter-toggle').click(function (e) {
              e.preventDefault();
              $(this).parents('.finder-group').find('.filters-wrap').animate({
                left: 0
              });
            });

            $('.back-link').click(function (e) {
              e.preventDefault();
              $(this).parent().parent().animate({
                left: '100%'
              });
            });

            $('.location-item .btn').click(function(e){
              e.preventDefault();
              $(this).parents('.finder-group').find('.location-detail-wrap').animate({
                left: 0
              });
            });

            $('#locations_all').on('click', '.btn', function(e) {
              e.preventDefault();
              $(this).closest('.finder-group').find('.location-detail-wrap').animate({
                left: 0
              });
            });            

            $('#location-search-form').on('submit', function (e) {
              e.preventDefault();
              let query = $('#location-search').val().toLowerCase();

              if (query.length == 0) {
                document.querySelector('#location-validation').style = "disply: block;";
              } else {

                let filteredLocations = locations.filter(function (location) {
                  return location.title.toLowerCase().includes(query);
                });

                if (filteredLocations.length > 0) {
                  let lat = filteredLocations[0].lat;
                  let lng = filteredLocations[0].lng;
                  map.setCenter({ lat: lat, lng: lng });
                  map.setZoom(13);

                } else {
                  console.log("No locations found");
                }
              }
            });

            let currentInfoWindow = null;

            $(document).on('click', '.view_location', function (e) {
              e.preventDefault();
              
              lat = $(this).data('lat');
              lng = $(this).data('lng');
              title = $(this).data('title');
              phone = $(this).data('phone');
              email = $(this).data('email');
              link_title = $(this).data('link-title');
              link = $(this).data('link');
              address = $(this).data('address');
              desc = $(this).data('desc');
          
              map.setCenter({ lat: lat, lng: lng });
              map.setZoom(13);
          
              // const specificMarker = markers.find(marker => marker.getPosition().lat() === lat && marker.getPosition().lng() === lng);
              const specificMarker = markers.find(marker => 
                marker.position.lat === lat && marker.position.lng === lng
              );          

              if (specificMarker) {
                // If there's an existing infoWindow, close it before opening the new one
                if (currentInfoWindow) {
                  currentInfoWindow.close();
                }

                // Create a new InfoWindow
                const infoWindow = new google.maps.InfoWindow({
                  content: `<div class="location-title-body"><label class="location-title">${title}</label></div>`,
                  disableAutoPan: true,
                });

                // Open the new InfoWindow
                infoWindow.open(map, specificMarker);

                // Update the currentInfoWindow reference to the newly opened one
                currentInfoWindow = infoWindow;
              }

              $('#detailed-title').text(title);
              $('#detailed-phone').text(phone);
              $('#detailed-email').text(email);
              $('#detailed-address').text(address);
              $('#detailed-desc').html(desc);

              if(address && address !== ''){
                $('#detailed-address').show();
              } else {
                  $('#detailed-address').hide();
              }

              if(desc && desc !== ''){
                $('#detailed-desc').show();
              } else {
                  $('#detailed-desc').hide();
              }

              if(title && title !== ''){
                  $('#detailed-title').show();
              } else {
                  $('#detailed-title').hide();
              }

              if (phone && phone !== '') {
                  $('#detailed-phone').show();
              } else {
                  $('#detailed-phone').hide();
              }

              if (email && email !== '') {
                  $('#detailed-email').show();
              } else {
                  $('#detailed-email').hide();
              }

              if (link_title && link && link_title !== '') {
                  $('#detailed-link').show();
                  $('#detailed-link').text(link_title);
                  $('#detailed-link').attr('href', link);
              } else {
                  $('#detailed-link').hide();
              }
            });
          

            // $('#detailed-back-link').on('click', function () {
              
            //   map.setCenter({ lat: locations[0].lat, lng: locations[0].lng });
            //   map.setZoom(10);

            //   allLocations();
            // });

            $('#filter-back-link').on('click', function () {
            
              map.setCenter({ lat: locations[0].lat, lng: locations[0].lng });
              map.setZoom(10);

              allLocations();
            });

            function updateMarkers(servicesFiltered) {
              clearMarkers();
              servicesFiltered.forEach((location) => {
                addMarker(location.lat, location.lng, location.title);
              });

              map.setCenter({ lat: servicesFiltered[0].lat, lng: servicesFiltered[0].lng });
              map.setZoom(11);

            }

            function filterMapLocations() {
              var selectedServices = [];
              var selectedCategory = null;

              $('input[name^="service"]:checked').each(function () {
                selectedServices.push($(this).val());
              });

              var selectedCategory = $('#category-selector').val();

              var locations = drupalSettings.custom_map_all.locations.map(function (location) {
                return {
                  lat: parseFloat(location.lat),
                  lng: parseFloat(location.lng),
                  title: location.title,
                  services: location.services || [],
                  categorys: location.categorys,
                };
              });


              var servicesFiltered = locations.filter(function (location) {
                var categoryMatches = !selectedCategory || location.categorys.includes(selectedCategory);
                var serviceMatches = selectedServices.length === 0 || selectedServices.every(function (service) {
                  return location.services.includes(service);
                });
                return categoryMatches && serviceMatches;
              });

              updateMarkers(servicesFiltered);
            }

            $('#filters').on('click', filterMapLocations);
          }
        }
      }
    }
  };
})(jQuery, Drupal, drupalSettings);