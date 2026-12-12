<?php
/**
 * One-Click Appeereo Starter Template Installer inside WordPress Dashboard.
 * Appearance -> Appeereo Setup
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register Appearance -> Appeereo Setup page in WP Admin.
 */
function appeereo_register_setup_menu() {
	add_theme_page(
		__( 'Appeereo Setup', 'appeereo-astra' ),
		__( 'Appeereo Setup', 'appeereo-astra' ),
		'manage_options',
		'appeereo-starter-setup',
		'appeereo_render_setup_page'
	);
}
add_action( 'admin_menu', 'appeereo_register_setup_menu' );

/**
 * Show a helpful admin notice after theme activation until setup runs.
 */
function appeereo_setup_admin_notice() {
	if ( get_option( 'appeereo_starter_installed' ) || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$screen = get_current_screen();
	if ( $screen && 'appearance_page_appeereo-starter-setup' === $screen->id ) {
		return;
	}
	$setup_url = admin_url( 'themes.php?page=appeereo-starter-setup' );
	?>
	<div class="notice notice-info is-dismissible">
		<p>
			<strong><?php esc_html_e( 'Appeereo Astra Child is active!', 'appeereo-astra' ); ?></strong>
			<?php esc_html_e( 'Click below to create your Home, About Us, Services, Our Work, Blog, and Contact Us pages, menus, and Astra styling in one click.', 'appeereo-astra' ); ?>
			<a href="<?php echo esc_url( $setup_url ); ?>" class="button button-primary" style="margin-left:10px;">
				<?php esc_html_e( 'Run Appeereo Starter Setup', 'appeereo-astra' ); ?>
			</a>
		</p>
	</div>
	<?php
}
add_action( 'admin_notices', 'appeereo_setup_admin_notice' );

/**
 * Render the Appeereo Starter Setup Dashboard page.
 */
function appeereo_render_setup_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$installed_message = '';
	if ( isset( $_POST['appeereo_run_setup'] ) && check_admin_referer( 'appeereo_starter_setup_action', 'appeereo_starter_nonce' ) ) {
		$result = appeereo_install_starter_template();
		if ( ! is_wp_error( $result ) ) {
			$installed_message = sprintf(
				/* translators: 1: pages count, 2: posts count */
				__( 'Starter website installed! Created/updated %1$d pages, %2$d blog posts, navigation menu, logo, and Astra Customizer settings.', 'appeereo-astra' ),
				(int) $result['pages'],
				(int) $result['posts']
			);
		}
	}
	?>
	<div class="wrap" style="max-width:780px;">
		<h1><?php esc_html_e( 'Appeereo Astra Starter Template Setup', 'appeereo-astra' ); ?></h1>
		<p style="font-size:14px;color:#475569;">
			<?php esc_html_e( 'This lightweight installer sets up your complete Appeereo digital marketing agency website using native WordPress Gutenberg blocks and Astra Customizer settings—with zero heavy page builders or bloated plugins.', 'appeereo-astra' ); ?>
		</p>

		<?php if ( $installed_message ) : ?>
			<div class="notice notice-success">
				<p><strong><?php echo esc_html( $installed_message ); ?></strong></p>
				<p>
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="button button-primary" target="_blank" rel="noopener">
						<?php esc_html_e( 'View Live Website', 'appeereo-astra' ); ?>
					</a>
					<a href="<?php echo esc_url( admin_url( 'edit.php?post_type=page' ) ); ?>" class="button">
						<?php esc_html_e( 'Edit Pages in Dashboard', 'appeereo-astra' ); ?>
					</a>
				</p>
			</div>
		<?php endif; ?>

		<div class="card" style="padding:24px;max-width:100%;margin-top:16px;">
			<h2><?php esc_html_e( 'What This One-Click Setup Configures', 'appeereo-astra' ); ?></h2>
			<ul style="list-style:disc;padding-left:20px;line-height:1.8;">
				<li><?php esc_html_e( 'Creates 6 editable Gutenberg pages: Home, About Us, Services, Our Work, Blog, and Contact Us.', 'appeereo-astra' ); ?></li>
				<li><?php esc_html_e( 'Publishes 4 starter agency blog articles across SEO, Paid Media, Branding, and Web Performance.', 'appeereo-astra' ); ?></li>
				<li><?php esc_html_e( 'Configures Static Homepage & Blog Posts Page automatically.', 'appeereo-astra' ); ?></li>
				<li><?php esc_html_e( 'Builds Primary Header Navigation & Footer Menu.', 'appeereo-astra' ); ?></li>
				<li><?php esc_html_e( 'Uploads the official transparent Appeereo logo and applies the Blue, White & Dark Astra palette.', 'appeereo-astra' ); ?></li>
			</ul>

			<form method="post" style="margin-top:20px;">
				<?php wp_nonce_field( 'appeereo_starter_setup_action', 'appeereo_starter_nonce' ); ?>
				<button type="submit" name="appeereo_run_setup" value="1" class="button button-primary button-hero">
					<?php echo get_option( 'appeereo_starter_installed' ) ? esc_html__( 'Re-sync Appeereo Starter Content', 'appeereo-astra' ) : esc_html__( 'Install Appeereo Starter Template', 'appeereo-astra' ); ?>
				</button>
			</form>
		</div>
	</div>
	<?php
}

/**
 * Programmatically install Appeereo starter pages, posts, menu, logo, and Astra options.
 *
 * @return array
 */
function appeereo_install_starter_template() {
	update_option( 'blogname', 'Appeereo Marketing' );
	update_option( 'blogdescription', 'Digital Growth, Engineered Simply.' );

	$pages_data  = appeereo_get_starter_pages_data();
	$page_ids    = array();
	$pages_count = 0;

	foreach ( $pages_data as $key => $page ) {
		$existing = get_page_by_path( $page['slug'] );
		$post_arr = array(
			'post_title'   => $page['title'],
			'post_name'    => $page['slug'],
			'post_content' => $page['content'],
			'post_status'  => 'publish',
			'post_type'    => 'page',
		);

		if ( $existing ) {
			$post_arr['ID'] = $existing->ID;
			$page_id        = wp_update_post( $post_arr );
		} else {
			$page_id = wp_insert_post( $post_arr );
		}

		if ( $page_id && ! is_wp_error( $page_id ) ) {
			$page_ids[ $key ] = $page_id;
			$pages_count++;

			update_post_meta( $page_id, '_appeereo_starter_page', '1' );
			update_post_meta( $page_id, 'site-sidebar-layout', 'no-sidebar' );
			update_post_meta( $page_id, 'site-content-layout', 'page-builder' );
			update_post_meta( $page_id, 'ast-title-bar-display', 'disabled' );
			update_post_meta( $page_id, 'site-post-title', 'disabled' );
		}
	}

	// Set Static Homepage & Blog Page
	if ( ! empty( $page_ids['home'] ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $page_ids['home'] );
	}
	if ( ! empty( $page_ids['blog'] ) ) {
		update_option( 'page_for_posts', $page_ids['blog'] );
	}

	// Create Starter Blog Posts
	$posts_data  = appeereo_get_starter_posts_data();
	$posts_count = 0;
	foreach ( $posts_data as $post_item ) {
		$existing_post = get_page_by_path( $post_item['slug'], OBJECT, 'post' );
		if ( $existing_post ) {
			continue;
		}

		$cat_id = wp_create_category( $post_item['category'] );
		$new_id = wp_insert_post(
			array(
				'post_title'    => $post_item['title'],
				'post_name'     => $post_item['slug'],
				'post_excerpt'  => $post_item['excerpt'],
				'post_content'  => $post_item['content'],
				'post_status'   => 'publish',
				'post_type'     => 'post',
				'post_category' => $cat_id ? array( (int) $cat_id ) : array(),
			)
		);
		if ( $new_id && ! is_wp_error( $new_id ) ) {
			$posts_count++;
		}
	}

	// Create Primary Navigation Menu
	$menu_name = 'Appeereo Primary Menu';
	$menu_obj  = wp_get_nav_menu_object( $menu_name );
	$menu_id   = $menu_obj ? $menu_obj->term_id : wp_create_nav_menu( $menu_name );

	if ( $menu_id && ! is_wp_error( $menu_id ) ) {
		$existing_items = wp_get_nav_menu_items( $menu_id );
		if ( empty( $existing_items ) ) {
			$order = array( 'home', 'about-us', 'services', 'our-work', 'blog', 'contact-us' );
			foreach ( $order as $slug ) {
				if ( ! empty( $page_ids[ $slug ] ) ) {
					wp_update_nav_menu_item(
						$menu_id,
						0,
						array(
							'menu-item-object-id' => $page_ids[ $slug ],
							'menu-item-object'    => 'page',
							'menu-item-type'      => 'post_type',
							'menu-item-status'    => 'publish',
						)
					);
				}
			}
		}
		$locations                = get_theme_mod( 'nav_menu_locations', array() );
		$locations['primary']     = $menu_id;
		$locations['footer_menu'] = $menu_id;
		set_theme_mod( 'nav_menu_locations', $locations );
	}

	// Upload Official Appeereo Logo into Media Library & Assign
	if ( ! get_theme_mod( 'custom_logo' ) ) {
		$logo_path = APPEEREO_CHILD_DIR . '/assets/images/logo-blue-transparent.png';
		if ( file_exists( $logo_path ) ) {
			require_once ABSPATH . 'wp-admin/includes/file.php';
			require_once ABSPATH . 'wp-admin/includes/media.php';
			require_once ABSPATH . 'wp-admin/includes/image.php';

			$upload_dir = wp_upload_dir();
			if ( empty( $upload_dir['error'] ) && wp_mkdir_p( $upload_dir['path'] ) ) {
				$dest_file = trailingslashit( $upload_dir['path'] ) . 'appeereo-logo-blue.png';
				if ( copy( $logo_path, $dest_file ) ) {
					$file_type = wp_check_filetype( basename( $dest_file ), null );
					$attach_id = wp_insert_attachment(
						array(
							'guid'           => trailingslashit( $upload_dir['url'] ) . basename( $dest_file ),
							'post_mime_type' => $file_type['type'],
							'post_title'     => 'Appeereo Logo',
							'post_status'    => 'inherit',
						),
						$dest_file
					);
					if ( $attach_id && ! is_wp_error( $attach_id ) ) {
						$attach_data = wp_generate_attachment_metadata( $attach_id, $dest_file );
						wp_update_attachment_metadata( $attach_id, $attach_data );
						set_theme_mod( 'custom_logo', $attach_id );
					}
				}
			}
		}
	}

	// Sync Astra Customizer Settings cleanly
	$astra_settings = get_option( 'astra-settings', array() );
	if ( ! is_array( $astra_settings ) ) {
		$astra_settings = array();
	}
	$astra_settings['site-content-width']                = 1200;
	$astra_settings['site-sidebar-layout']               = 'no-sidebar';
	$astra_settings['single-page-sidebar-layout']        = 'no-sidebar';
	$astra_settings['archive-post-sidebar-layout']       = 'no-sidebar';
	$astra_settings['single-post-sidebar-layout']        = 'no-sidebar';
	$astra_settings['body-font-family']                  = "'Inter', sans-serif";
	$astra_settings['headings-font-family']              = "'Plus Jakarta Sans', sans-serif";
	$astra_settings['theme-color']                       = '#0B63CE';
	$astra_settings['link-color']                        = '#0B63CE';
	$astra_settings['link-h-color']                      = '#084FA6';
	$astra_settings['text-color']                        = '#0F172A';
	$astra_settings['headings-color']                    = '#0B1220';
	$astra_settings['button-color']                      = '#FFFFFF';
	$astra_settings['button-h-color']                    = '#FFFFFF';
	$astra_settings['button-bg-color']                   = '#0B63CE';
	$astra_settings['button-bg-h-color']                 = '#084FA6';
	$astra_settings['button-radius']                     = 8;
	$astra_settings['display-site-title']                = false;
	$astra_settings['display-site-tagline']              = false;
	$astra_settings['ast-header-custom-logo-width']      = array(
		'desktop' => 150,
		'tablet'  => 135,
		'mobile'  => 120,
	);
	$astra_settings['header-main-rt-section']            = 'button';
	$astra_settings['header-main-rt-section-button-text'] = 'Book a Call';
	$astra_settings['header-main-rt-section-button-link'] = home_url( '/contact-us/' );
	$astra_settings['footer-copyright-editor']           = 'Copyright © [current_year] Appeereo Marketing. All rights reserved.';
	$astra_settings['footer-sml-section-1-credit']       = 'Copyright © [current_year] Appeereo Marketing. All rights reserved.';
	update_option( 'astra-settings', $astra_settings );

	update_option( 'appeereo_starter_installed', 1 );

	return array(
		'pages' => $pages_count,
		'posts' => $posts_count,
	);
}
