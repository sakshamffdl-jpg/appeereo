<?php
/**
 * Appeereo Astra Child Theme functions and definitions.
 *
 * @package Appeereo_Astra_Child
 * @since   1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'APPEEREO_CHILD_VERSION', '1.0.0' );
define( 'APPEEREO_CHILD_DIR', get_stylesheet_directory() );
define( 'APPEEREO_CHILD_URI', get_stylesheet_directory_uri() );

/**
 * Enqueue parent Astra styles, Google Fonts, child stylesheet, and lightweight motion script.
 */
function appeereo_enqueue_assets() {
	// Google Fonts: Plus Jakarta Sans (Headings) + Inter (Body)
	wp_enqueue_style(
		'appeereo-google-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
		array(),
		null
	);

	// Child theme stylesheet (depends on Astra's theme-css when active)
	$parent_deps = wp_style_is( 'astra-theme-css', 'registered' ) ? array( 'astra-theme-css' ) : array();
	wp_enqueue_style(
		'appeereo-astra-child-css',
		get_stylesheet_uri(),
		$parent_deps,
		APPEEREO_CHILD_VERSION
	);

	// Lightweight vanilla JS for subtle scroll reveals & AJAX enquiry submission
	wp_enqueue_script(
		'appeereo-motion-js',
		APPEEREO_CHILD_URI . '/assets/js/appeereo-motion.js',
		array(),
		APPEEREO_CHILD_VERSION,
		true
	);

	wp_localize_script(
		'appeereo-motion-js',
		'appeereoData',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'appeereo_enquiry_nonce' ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'appeereo_enqueue_assets', 20 );

/**
 * Load Google Fonts inside the Gutenberg block editor so previews match the live site.
 */
function appeereo_editor_assets() {
	add_editor_style( 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap' );
	add_editor_style( 'style.css' );
}
add_action( 'after_setup_theme', 'appeereo_editor_assets' );

/**
 * Register clean navigation locations & block editor theme supports.
 */
function appeereo_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'editor-styles' );

	// Appeereo Blue, White & Dark Palette in Gutenberg Color Picker
	add_theme_support(
		'editor-color-palette',
		array(
			array(
				'name'  => __( 'Appeereo Blue', 'appeereo-astra' ),
				'slug'  => 'appeereo-blue',
				'color' => '#0B63CE',
			),
			array(
				'name'  => __( 'Appeereo Deep Blue', 'appeereo-astra' ),
				'slug'  => 'appeereo-blue-dark',
				'color' => '#084FA6',
			),
			array(
				'name'  => __( 'Midnight Navy', 'appeereo-astra' ),
				'slug'  => 'appeereo-dark',
				'color' => '#0B1220',
			),
			array(
				'name'  => __( 'Dark Surface', 'appeereo-astra' ),
				'slug'  => 'appeereo-dark-surface',
				'color' => '#131C2E',
			),
			array(
				'name'  => __( 'Slate Body', 'appeereo-astra' ),
				'slug'  => 'appeereo-slate',
				'color' => '#475569',
			),
			array(
				'name'  => __( 'Soft Ice Gray', 'appeereo-astra' ),
				'slug'  => 'appeereo-light',
				'color' => '#F5F8FC',
			),
			array(
				'name'  => __( 'Pure White', 'appeereo-astra' ),
				'slug'  => 'appeereo-white',
				'color' => '#FFFFFF',
			),
			array(
				'name'  => __( 'Blue Tint', 'appeereo-astra' ),
				'slug'  => 'appeereo-tint',
				'color' => '#EAF3FF',
			),
		)
	);
}
add_action( 'after_setup_theme', 'appeereo_theme_setup' );

/**
 * Include modular child theme features.
 */
require_once APPEEREO_CHILD_DIR . '/inc/astra-defaults.php';
require_once APPEEREO_CHILD_DIR . '/inc/seo-schema.php';
require_once APPEEREO_CHILD_DIR . '/inc/contact-form.php';
require_once APPEEREO_CHILD_DIR . '/inc/block-patterns.php';
require_once APPEEREO_CHILD_DIR . '/inc/starter-pages.php';
require_once APPEEREO_CHILD_DIR . '/inc/starter-setup.php';
