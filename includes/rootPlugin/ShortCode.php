<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Shortcode {
	function __construct() {
		// Kept as csb_code: existing posts and templates contain [csb_code id="…"].
		add_shortcode( 'csb_code', [ $this, 'onAddShortcode' ] );
	}

	function onAddShortcode( $atts ) {
		if ( empty( $atts ) || ! isset( $atts['id'] ) ) {
			return '<p>' . esc_html__( 'Please provide a valid ID.', 'code-snippets-block' ) . '</p>';
		}

		$post = get_post( absint( $atts['id'] ) );

		if ( ! $post || 'bch_block' !== $post->post_type ) {
			/* translators: %s: snippet ID */
			return '<p>' . esc_html( sprintf( __( 'Error: Code Snippets Block with ID %s not found.', 'code-snippets-block' ), $atts['id'] ) ) . '</p>';
		}

		// Only published snippets are printed for everyone. Drafts, private or trashed snippets
		// are shown only to users who may read them (e.g. while previewing).
		if ( 'publish' !== $post->post_status && ! current_user_can( 'read_post', $post->ID ) ) {
			return '';
		}

		// A password-protected snippet is printed only after its password was entered.
		if ( post_password_required( $post ) ) {
			return '';
		}

		// A snippet that (directly or through another snippet) contains its own [csb_code] would
		// render itself again and again until PHP runs out of memory. Print each one only once per chain.
		static $rendering = [];
		if ( isset( $rendering[ $post->ID ] ) ) {
			return '';
		}
		$rendering[ $post->ID ] = true;
		SavedCode::remember( $post->ID );

		$blocks   = parse_blocks( $post->post_content );
		$output   = '';
		$registry = \WP_Block_Type_Registry::get_instance();

		// Every block of the snippet is printed, not only the Code block, on purpose: saved snippets may
		// hold headings, text or images too, and those would disappear from existing pages.
		foreach ( $blocks as $block ) {
			$name = isset( $block['blockName'] ) ? (string) $block['blockName'] : '';

			// Skip our blocks that this site does not provide (e.g. content created with another
			// edition of the plugin), so the shortcode never prints leftover block markup.
			if ( 0 === strpos( $name, 'bch/' ) && ! $registry->is_registered( $name ) ) {
				continue;
			}

			$output .= render_block( $block );
		}

		unset( $rendering[ $post->ID ] );

		return $output;
	}
}
