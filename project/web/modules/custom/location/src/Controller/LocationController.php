<?php

namespace Drupal\location\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\node\Entity\Node;
use Symfony\Component\HttpFoundation\JsonResponse;

class LocationController extends ControllerBase {

  public function listLocations() {
    // Get service filters from the query parameter if they are set
    $service_filters = \Drupal::request()->query->get('services');

   
      // Get tier 2 nodes that have the 'Service' page type and match the selected services
      $service_query = \Drupal::entityTypeManager()->getStorage('node')->getQuery();
      $service_query->condition('type', 'clinical_tier_2'); // Assuming this is your clinical tier 2 content type
      $service_query->condition('field_page_type', 'service'); // Only 'Service' page type
      $service_query->accessCheck(FALSE);

      $service_nids = $service_query->execute();
      $service_nodes = Node::loadMultiple($service_nids);
      $services = [];

      foreach ($service_nodes as $node) {
          $service_locations = []; // Reset for each service node
      
          // Check if the service node has the 'field_locations' field and it's not empty
          if ($node->hasField('field_locations') && !$node->get('field_locations')->isEmpty()) {
              $referenced_location_ids = array_column($node->get('field_locations')->getValue(), 'target_id');
              
              // Load referenced location nodes
              $referenced_locations = Node::loadMultiple($referenced_location_ids);
              foreach ($referenced_locations as $location_node) {
                  $service_locations[] = $location_node->label(); // Collect location titles
              }
          }
      
          // Add service details along with referenced locations
          $services[] = [
              'Service_title' => $node->label(),
              'Referenced_locations' => $service_locations, // Array of locations
          ];
      }
      
    $query = \Drupal::entityTypeManager()->getStorage('node')->getQuery();
    $query->condition('type', 'location');
    $query->condition('status', 1);
    $query->accessCheck(FALSE);
    $nids = $query->execute();
    $location_nodes = Node::loadMultiple($nids);

    $locations = [];
    foreach ($location_nodes as $node) {
        $locations[] = [
            'nid' => $node->id(),
            'title' => $node->label(),
            'address' => $node->get('field_title')->value, // Adjust to match field machine name.
            'description' => $node->get('field_description')->value, // Adjust to match field machine name.
            'opening_hours' => $node->get('field_news_description')->value, // Adjust to match field machine name.
            'longitude' => $node->get('field_longitude')->value, // Adjust to match field machine name.
            'latitude' => $node->get('field_latitude')->value, // Adjust to match field machine name.
          ];
    }
    // dd($locations);
 $response = [
        'services' => $services,
        'locations' => $locations,
    ];

    return new JsonResponse($response);
  }

}
