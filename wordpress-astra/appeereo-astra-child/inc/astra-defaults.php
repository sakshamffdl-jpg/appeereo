<?php
/**
 * Astra Theme Defaults & Global Palette Integration for Appeereo.
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Override Astra default global color palette and typography cleanly.
 *
 * @param array $defaults Astra default theme options.
 * @return array
 */
function appeereo_astra_theme_defaults( $defaults ) {
	// Container & Layout
	$defaults['site-content-width']            = 1200;
	$defaults['site-layout']                   = 'ast-full-width-layout';
	$defaults['site-sidebar-layout']           = 'no-sidebar';
	$defaults['single-page-sidebar-layout']    = 'no-sidebar';
	$defaults['archive-post-sidebar-layout']   = 'no-sidebar';
	$defaults['single-post-sidebar-layout']    = 'no-sidebar';
	$defaults['single-page-content-layout']    = 'page-builder';
	$defaults['blog-post-structure']           = array( 'image', 'title-meta' );

	// Typography (Plus Jakarta Sans + Inter)
	$defaults['body-font-family']        = "'Inter', sans-serif";
	$defaults['body-font-weight']        = '400';
	$defaults['font-size-body']          = array(
		'desktop'      => 16,
		'tablet'       => 16,
		'mobile'       => 15,
		'desktop-unit' => 'px',
		'tablet-unit'  => 'px',
		'mobile-unit'  => 'px',
	);

	$defaults['headings-font-family']    = "'Plus Jakarta Sans', sans-serif";
	$defaults['headings-font-weight']    = '700';

	// Color Palette (Blue, White, Dark)
	$defaults['theme-color']             = '#0B63CE';
	$defaults['link-color']              = '#0B63CE';
	$defaults['link-h-color']            = '#084FA6';
	$defaults['text-color']              = '#0F172A';
	$defaults['headings-color']          = '#0B1220';

	// Buttons
	$defaults['button-color']            = '#FFFFFF';
	$defaults['button-h-color']          = '#FFFFFF';
	$defaults['button-bg-color']         = '#0B63CE';
	$defaults['button-bg-h-color']       = '#084FA6';
	$defaults['button-radius']           = 8;

	// Header & Footer
	$defaults['header-main-rt-section']  = 'button';
	$defaults['header-main-rt-section-button-text'] = __( 'Book a Call', 'appeereo-astra' );
	$defaults['header-main-rt-section-button-link'] = home_url( '/contact-us/' );
	$defaults['footer-sml-layout']       = 'footer-sml-layout-2';
	$defaults['footer-sml-section-1']    = 'custom';
	$defaults['footer-sml-section-1-credit'] = sprintf(
		/* translators: %s: current year */
		__( 'Copyright © %s Appeereo Marketing. All rights reserved.', 'appeereo-astra' ),
		'[current_year]'
	);

	return $defaults;
}
add_filter( 'astra_theme_defaults', 'appeereo_astra_theme_defaults' );

/**
 * Expose Appeereo's blue/white/dark palette inside Astra's Global Color Picker.
 *
 * @param array $palettes Existing Astra color palettes.
 * @return array
 */
function appeereo_astra_global_palette( $palettes ) {
	$palettes['currentPalette'] = 'palette_1';
	$palettes['palettes']['palette_1'] = array(
		'#0B63CE', // 0: Brand Blue
		'#084FA6', // 1: Hover Blue
		'#0B1220', // 2: Dark Navy Heading
		'#475569', // 3: Body Slate
		'#F5F8FC', // 4: Light Background
		'#FFFFFF', // 5: Crisp White
		'#131C2E', // 6: Dark Card Surface
		'#E2E8F0', // 7: Border
		'#EAF3FF', // 8: Blue Tint
	);
	return $palettes;
}
add_filter( 'astra_global_color_palettes', 'appeereo_astra_global_palette' );

/**
 * Ensure starter pages created with Appeereo layout render full-width without default Astra title banner.
 *
 * @param string $layout Current content layout.
 * @return string
 */
function appeereo_page_content_layout( $layout ) {
	if ( is_page() && get_post_meta( get_the_ID(), '_appeereo_starter_page', true ) ) {
		return 'page-builder';
	}
	return $layout;
}
add_filter( 'astra_get_content_layout', 'appeereo_page_content_layout' );

/**
 * Hide default page H1 title on Appeereo custom block pages because each page includes its own hero H1.
 *
 * @param bool $enabled Whether Astra title is enabled.
 * @return bool
 */
function appeereo_disable_starter_page_title( $enabled ) {
	if ( is_page() && get_post_meta( get_the_ID(), '_appeereo_starter_page', true ) ) {
		return false;
	}
	return $enabled;
}
add_filter( 'astra_the_title_enabled', 'appeereo_disable_starter_page_title' );

/**
 * Render a clean matching dark hero header on the Blog index & category archives.
 */
function appeereo_blog_archive_banner() {
	if ( ! is_home() && ! is_category() && ! is_tag() ) {
		return;
	}
	$title    = is_category() ? single_cat_title( '', false ) : __( 'Digital Growth Playbooks & Agency Notes.', 'appeereo-astra' );
	$subtitle = __( 'Actionable frameworks on SEO, paid media creative testing, brand positioning, and fast web architecture.', 'appeereo-astra' );
	?>
	<section class="ap-hero" style="margin-bottom:36px;">
		<div class="ap-container">
			<p class="ap-eyebrow ap-eyebrow--dark"><?php esc_html_e( 'Appeereo Insights', 'appeereo-astra' ); ?></p>
			<h1 style="margin:12px 0 12px;"><?php echo esc_html( $title ); ?></h1>
			<p class="ap-hero-sub" style="margin:0;"><?php echo esc_html( $subtitle ); ?></p>
		</div>
	</section>
	<?php
}
add_action( 'astra_content_before', 'appeereo_blog_archive_banner' );
