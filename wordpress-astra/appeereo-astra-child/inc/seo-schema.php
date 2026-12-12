<?php
/**
 * Lightweight SEO Meta Tags & Schema.org JSON-LD for Appeereo.
 * Automatically defers to Yoast SEO or Rank Math if installed.
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Output clean Open Graph, Meta Description, and Schema.org JSON-LD in <head>.
 */
function appeereo_output_seo_head() {
	// Avoid duplicate tags if a dedicated SEO plugin is active.
	if ( defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || class_exists( 'All_in_One_SEO_Pack' ) ) {
		return;
	}

	$site_name   = get_bloginfo( 'name' ) ?: 'Appeereo Marketing';
	$description = get_bloginfo( 'description' ) ?: 'Appeereo is a modern digital marketing agency helping ambitious brands grow with SEO, Paid Media, Branding, and high-speed Websites.';
	$url         = home_url( '/' );
	$title       = wp_get_document_title();

	if ( is_singular() ) {
		$url     = get_permalink();
		$excerpt = get_the_excerpt();
		if ( ! empty( $excerpt ) ) {
			$description = wp_strip_all_tags( $excerpt );
		}
	}

	$description = wp_trim_words( $description, 28, '...' );
	?>
	<meta name="description" content="<?php echo esc_attr( $description ); ?>" />
	<meta property="og:type" content="<?php echo is_single() ? 'article' : 'website'; ?>" />
	<meta property="og:title" content="<?php echo esc_attr( $title ); ?>" />
	<meta property="og:description" content="<?php echo esc_attr( $description ); ?>" />
	<meta property="og:url" content="<?php echo esc_url( $url ); ?>" />
	<meta property="og:site_name" content="<?php echo esc_attr( $site_name ); ?>" />
	<meta name="twitter:card" content="summary_large_image" />
	<?php
	if ( is_front_page() ) {
		$schema = array(
			'@context'    => 'https://schema.org',
			'@type'       => 'ProfessionalService',
			'name'        => 'Appeereo Marketing',
			'url'         => home_url( '/' ),
			'telephone'   => '+91-81071-90955',
			'email'       => 'sakshamffdl@gmail.com',
			'description' => $description,
			'address'     => array(
				'@type'           => 'PostalAddress',
				'addressLocality' => 'Jaipur',
				'addressRegion'   => 'Rajasthan',
				'addressCountry'  => 'IN',
			),
			'sameAs'      => array(
				'https://www.linkedin.com/company/appeereo-marketing',
				'https://www.instagram.com/appeereo.marketing',
				'https://www.facebook.com/appeereomarketing',
			),
		);
		echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
	} elseif ( is_single() ) {
		$schema = array(
			'@context'         => 'https://schema.org',
			'@type'            => 'BlogPosting',
			'headline'         => get_the_title(),
			'datePublished'    => get_the_date( 'c' ),
			'dateModified'     => get_the_modified_date( 'c' ),
			'mainEntityOfPage' => get_permalink(),
			'author'           => array(
				'@type' => 'Person',
				'name'  => get_the_author(),
			),
			'publisher'        => array(
				'@type' => 'Organization',
				'name'  => $site_name,
			),
		);
		echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
	}
}
add_action( 'wp_head', 'appeereo_output_seo_head', 5 );
