<?php
/**
 * Built-In Lightweight Contact Form Shortcode & Dashboard Lead Storage.
 * Eliminates the need for heavy form plugins while keeping enquiries manageable in WP Admin.
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register private Enquiries post type visible in WordPress Dashboard.
 */
function appeereo_register_enquiry_cpt() {
	register_post_type(
		'appeereo_enquiry',
		array(
			'labels'          => array(
				'name'          => __( 'Enquiries', 'appeereo-astra' ),
				'singular_name' => __( 'Enquiry', 'appeereo-astra' ),
				'menu_name'     => __( 'Enquiries', 'appeereo-astra' ),
				'all_items'     => __( 'All Enquiries', 'appeereo-astra' ),
			),
			'public'          => false,
			'show_ui'         => true,
			'show_in_menu'    => true,
			'menu_icon'       => 'dashicons-email-alt',
			'menu_position'   => 25,
			'supports'        => array( 'title', 'editor' ),
			'capability_type' => 'post',
			'map_meta_cap'    => true,
		)
	);
}
add_action( 'init', 'appeereo_register_enquiry_cpt' );

/**
 * Render clean [appeereo_contact_form] shortcode.
 *
 * @return string
 */
function appeereo_render_contact_form_shortcode() {
	ob_start();
	?>
	<div class="ap-form-card">
		<form class="ap-contact-form" method="post" novalidate>
			<!-- Honeypot anti-spam field -->
			<div style="position:absolute;left:-9999px;" aria-hidden="true">
				<label for="ap-company-site">Leave empty</label>
				<input type="text" id="ap-company-site" name="ap_website_trap" tabindex="-1" autocomplete="off" />
			</div>

			<div class="ap-form-grid">
				<div class="ap-form-field">
					<label for="ap-name"><?php esc_html_e( 'Full Name *', 'appeereo-astra' ); ?></label>
					<input type="text" id="ap-name" name="name" required placeholder="<?php esc_attr_e( 'e.g. Aarav Sharma', 'appeereo-astra' ); ?>" />
				</div>

				<div class="ap-form-field">
					<label for="ap-email"><?php esc_html_e( 'Work Email *', 'appeereo-astra' ); ?></label>
					<input type="email" id="ap-email" name="email" required placeholder="<?php esc_attr_e( 'you@company.com', 'appeereo-astra' ); ?>" />
				</div>

				<div class="ap-form-field">
					<label for="ap-phone"><?php esc_html_e( 'Phone / WhatsApp', 'appeereo-astra' ); ?></label>
					<input type="tel" id="ap-phone" name="phone" placeholder="+91 98765 43210" />
				</div>

				<div class="ap-form-field">
					<label for="ap-service"><?php esc_html_e( 'Service Needed', 'appeereo-astra' ); ?></label>
					<select id="ap-service" name="service">
						<option value="SEO"><?php esc_html_e( 'SEO', 'appeereo-astra' ); ?></option>
						<option value="Social Media Marketing"><?php esc_html_e( 'Social Media Marketing', 'appeereo-astra' ); ?></option>
						<option value="Paid Advertising"><?php esc_html_e( 'Paid Advertising', 'appeereo-astra' ); ?></option>
						<option value="Branding"><?php esc_html_e( 'Branding', 'appeereo-astra' ); ?></option>
						<option value="Graphic Design"><?php esc_html_e( 'Graphic Design', 'appeereo-astra' ); ?></option>
						<option value="Website Development"><?php esc_html_e( 'Website Development', 'appeereo-astra' ); ?></option>
					</select>
				</div>

				<div class="ap-form-field ap-form-field--full">
					<label for="ap-message"><?php esc_html_e( 'Project Goals & Timeline *', 'appeereo-astra' ); ?></label>
					<textarea id="ap-message" name="message" rows="4" required placeholder="<?php esc_attr_e( 'Tell us about your brand, current challenges, and what success looks like...', 'appeereo-astra' ); ?>"></textarea>
				</div>
			</div>

			<div style="margin-top: 20px;">
				<button type="submit" class="ap-btn ap-btn-primary" style="border:none;padding:14px 28px;cursor:pointer;width:100%;">
					<?php esc_html_e( 'Send Enquiry to Appeereo', 'appeereo-astra' ); ?>
				</button>
			</div>

			<div class="ap-form-status" role="status" aria-live="polite" hidden></div>
		</form>
	</div>
	<?php
	return ob_get_clean();
}
add_shortcode( 'appeereo_contact_form', 'appeereo_render_contact_form_shortcode' );

/**
 * Handle AJAX contact form submission securely.
 */
function appeereo_handle_enquiry_ajax() {
	check_ajax_referer( 'appeereo_enquiry_nonce', 'nonce' );

	// Silent success if honeypot is filled by bots
	if ( ! empty( $_POST['ap_website_trap'] ) ) {
		wp_send_json_success( array( 'message' => __( 'Thank you! Your message has been received.', 'appeereo-astra' ) ) );
	}

	$name    = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
	$email   = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	$phone   = isset( $_POST['phone'] ) ? sanitize_text_field( wp_unslash( $_POST['phone'] ) ) : '';
	$service = isset( $_POST['service'] ) ? sanitize_text_field( wp_unslash( $_POST['service'] ) ) : '';
	$message = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

	if ( empty( $name ) || empty( $email ) || ! is_email( $email ) || empty( $message ) ) {
		wp_send_json_error(
			array(
				'message' => __( 'Please enter your name, a valid email address, and your project details.', 'appeereo-astra' ),
			)
		);
	}

	$post_content = sprintf(
		"Name: %s\nEmail: %s\nPhone: %s\nService: %s\n\nMessage:\n%s",
		$name,
		$email,
		$phone ?: 'Not provided',
		$service ?: 'General Enquiry',
		$message
	);

	wp_insert_post(
		array(
			'post_type'    => 'appeereo_enquiry',
			'post_title'   => sprintf( '%s — %s', $name, $service ?: 'Enquiry' ),
			'post_content' => $post_content,
			'post_status'  => 'publish',
		)
	);

	$admin_email = get_option( 'admin_email' );
	if ( is_email( $admin_email ) ) {
		wp_mail(
			$admin_email,
			sprintf( '[Appeereo Website] New Enquiry from %s', $name ),
			$post_content,
			array( 'Reply-To: ' . $name . ' <' . $email . '>' )
		);
	}

	wp_send_json_success(
		array(
			'message' => __( 'Thank you! We received your enquiry and will respond within 24 business hours.', 'appeereo-astra' ),
		)
	);
}
add_action( 'wp_ajax_appeereo_submit_enquiry', 'appeereo_handle_enquiry_ajax' );
add_action( 'wp_ajax_nopriv_appeereo_submit_enquiry', 'appeereo_handle_enquiry_ajax' );
