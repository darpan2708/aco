<?php

namespace Drupal\custom_map\Controller;

use Drupal\Core\Controller\ControllerBase;

/**
 * Returns responses for Custom Map routes.
 */
class CustomMapController extends ControllerBase {

  /**
   * Displays the Google Map.
   */
  public function displayMap() {
    $api_key = 'AIzaSyARkP1Opfmgyy1K98w80NtOYFCwt15oodI';
    $latitude = 37.7749;
    $longitude = -122.4194;

    return [
      '#theme' => 'custom_map_template',
      '#attached' => [
        'library' => [
          'custom_map/google_maps',
        ],
        'drupalSettings' => [
          'custom_map' => [
            'api_key' => $api_key,
            'latitude' => $latitude,
            'longitude' => $longitude,
          ],
        ],
      ],
    ];
  }

}