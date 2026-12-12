<?php
/**
 * Register Reusable Appeereo Gutenberg Block Patterns.
 * Accessible in WordPress Editor under (+) -> Patterns -> Appeereo Agency.
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register custom pattern category and modular Appeereo patterns.
 */
function appeereo_register_block_patterns() {
	if ( ! function_exists( 'register_block_pattern_category' ) || ! function_exists( 'register_block_pattern' ) ) {
		return;
	}

	register_block_pattern_category(
		'appeereo-agency',
		array(
			'label' => __( 'Appeereo Agency', 'appeereo-astra' ),
		)
	);

	$pages = appeereo_get_starter_pages_data();

	register_block_pattern(
		'appeereo/home-complete-layout',
		array(
			'title'       => __( 'Appeereo — Complete Home Page Layout', 'appeereo-astra' ),
			'description' => __( 'Full agency home layout with hero, capabilities bar, services grid, about split, featured work, process, blog posts, and CTA.', 'appeereo-astra' ),
			'categories'  => array( 'appeereo-agency' ),
			'content'     => $pages['home']['content'],
		)
	);

	register_block_pattern(
		'appeereo/services-grid',
		array(
			'title'       => __( 'Appeereo — Services Overview Grid', 'appeereo-astra' ),
			'description' => __( 'Six-card minimal service overview grid in blue, white, and dark palette.', 'appeereo-astra' ),
			'categories'  => array( 'appeereo-agency' ),
			'content'     => $pages['services']['content'],
		)
	);

	register_block_pattern(
		'appeereo/case-studies-dark',
			array(
			'title'       => __( 'Appeereo — Our Work Dark Case Studies', 'appeereo-astra' ),
			'description' => __( 'Dark navy showcase section for client outcomes and testimonials.', 'appeereo-astra' ),
			'categories'  => array( 'appeereo-agency' ),
			'content'     => $pages['our-work']['content'],
		)
	);

	register_block_pattern(
		'appeereo/contact-section',
		array(
			'title'       => __( 'Appeereo — Contact Info & Enquiry Form', 'appeereo-astra' ),
			'description' => __( 'Two-column contact details card and lightweight built-in enquiry form.', 'appeereo-astra' ),
			'categories'  => array( 'appeereo-agency' ),
			'content'     => $pages['contact-us']['content'],
		)
	);
}
add_action( 'init', 'appeereo_register_block_patterns' );
