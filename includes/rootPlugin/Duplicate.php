<?php
/**
 * "Duplicate" on the Code Snippets list: copies a snippet (its block, design,
 * settings, meta and terms) into a new draft, so a finished snippet can be
 * reused as a starting point. The copy gets its own ID, and with it its own
 * [csb_code] shortcode.
 *
 * @package CodeSnippetsBlock
 */

namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Duplicate {

	const POST_TYPE = 'bch_block';
	const ACTION    = 'csbch_duplicate';

	/** The action name up to 1.1.8. Still handled for one release, so a list page opened before the update keeps working. */
	const LEGACY_ACTION = 'csb_duplicate';

	/** Meta that belongs to the original post only. */
	const SKIP_META = [ '_edit_lock', '_edit_last', '_wp_old_slug', '_wp_old_date', '_wp_trash_meta_status', '_wp_trash_meta_time' ];

	function __construct() {
		add_filter( 'post_row_actions', [ $this, 'row_action' ], 10, 2 );
		add_action( 'admin_action_' . self::ACTION, [ $this, 'duplicate' ] );
		add_action( 'admin_action_' . self::LEGACY_ACTION, [ $this, 'duplicate' ] );
		add_action( 'admin_notices', [ $this, 'notice' ] );
		add_filter( 'removable_query_args', [ $this, 'removable_args' ] );
	}

	/**
	 * The link, placed straight after Quick Edit.
	 *
	 * @param array    $actions Row actions.
	 * @param \WP_Post $post    Post in the row.
	 * @return array
	 */
	function row_action( $actions, $post ) {
		if ( self::POST_TYPE !== $post->post_type || 'trash' === $post->post_status || ! current_user_can( 'edit_post', $post->ID ) ) {
			return $actions;
		}

		$url  = wp_nonce_url( admin_url( 'admin.php?action=' . self::ACTION . '&post=' . $post->ID ), self::ACTION . '_' . $post->ID );
		$link = '<a href="' . esc_url( $url ) . '" aria-label="' . esc_attr( sprintf( /* translators: %s: snippet title */ __( 'Duplicate “%s”', 'code-snippets-block' ), get_the_title( $post ) ) ) . '">' . esc_html__( 'Duplicate', 'code-snippets-block' ) . '</a>';

		$out = [];

		foreach ( $actions as $key => $html ) {
			$out[ $key ] = $html;

			if ( 'inline hide-if-no-js' === $key ) {
				$out['csbch_duplicate'] = $link;
			}
		}

		// No Quick Edit in this row: add it at the end.
		if ( ! isset( $out['csbch_duplicate'] ) ) {
			$out['csbch_duplicate'] = $link;
		}

		return $out;
	}

	/**
	 * Copy the snippet into a new draft and return to the list.
	 *
	 * @return void
	 */
	function duplicate() {
		$source_id = isset( $_GET['post'] ) ? absint( $_GET['post'] ) : 0;

		// A link made by 1.1.8 carries a nonce for the old action name.
		$action = ( 'admin_action_' . self::LEGACY_ACTION ) === current_action() ? self::LEGACY_ACTION : self::ACTION;

		check_admin_referer( $action . '_' . $source_id );

		$source = $source_id ? get_post( $source_id ) : null;
		$type   = get_post_type_object( self::POST_TYPE );

		if ( ! $source || self::POST_TYPE !== $source->post_type ) {
			wp_die( esc_html__( 'This code snippet could not be found.', 'code-snippets-block' ), '', [ 'response' => 404, 'back_link' => true ] );
		}

		// Reading the original and creating a new snippet are both needed.
		if ( ! current_user_can( 'edit_post', $source->ID ) || ! $type || ! current_user_can( $type->cap->create_posts ) ) {
			wp_die( esc_html__( 'You are not allowed to duplicate this code snippet.', 'code-snippets-block' ), '', [ 'response' => 403, 'back_link' => true ] );
		}

		$new_id = wp_insert_post( wp_slash( [
			'post_type'      => self::POST_TYPE,
			'post_status'    => 'draft',
			'post_author'    => get_current_user_id(),
			/* translators: %s: original snippet title */
			'post_title'     => sprintf( __( '%s (Copy)', 'code-snippets-block' ), $source->post_title ),
			// Copied byte for byte: block attributes hold the code and the whole design.
			'post_content'   => $source->post_content,
			'post_excerpt'   => $source->post_excerpt,
			'post_parent'    => $source->post_parent,
			'menu_order'     => $source->menu_order,
			'comment_status' => $source->comment_status,
			'ping_status'    => $source->ping_status,
		] ), true );

		if ( is_wp_error( $new_id ) ) {
			wp_die( esc_html( $new_id->get_error_message() ), '', [ 'response' => 500, 'back_link' => true ] );
		}

		foreach ( get_post_meta( $source->ID ) as $key => $values ) {
			if ( in_array( $key, self::SKIP_META, true ) ) {
				continue;
			}

			foreach ( $values as $value ) {
				add_post_meta( $new_id, $key, wp_slash( maybe_unserialize( $value ) ) );
			}
		}

		// The copy belongs to the current user, who may be an Administrator; its code is still the filtered one.
		if ( SavedCode::is_filtered( $source ) ) {
			update_post_meta( $new_id, SavedCode::META, '1' );
		}

		foreach ( get_object_taxonomies( self::POST_TYPE ) as $taxonomy ) {
			$terms = wp_get_object_terms( $source->ID, $taxonomy, [ 'fields' => 'ids' ] );

			if ( ! is_wp_error( $terms ) && $terms ) {
				wp_set_object_terms( $new_id, $terms, $taxonomy );
			}
		}

		// Signed, so notice() only trusts a redirect that came from here.
		wp_safe_redirect( add_query_arg( [
			'post_type'      => self::POST_TYPE,
			'csbch_duplicated' => $new_id,
			'csbch_nonce'      => wp_create_nonce( self::ACTION . '_done' ),
		], admin_url( 'edit.php' ) ) );
		exit;
	}

	/**
	 * Strips the notice args from the address bar, so a reload does not show it again.
	 *
	 * @param string[] $args Removable query args.
	 * @return string[]
	 */
	function removable_args( $args ) {
		$args[] = 'csbch_duplicated';
		$args[] = 'csbch_nonce';

		return $args;
	}

	/**
	 * "Code snippet duplicated as a draft." with a link to the copy.
	 *
	 * @return void
	 */
	function notice() {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || 'edit-' . self::POST_TYPE !== $screen->id ) {
			return;
		}

		$nonce = isset( $_GET['csbch_nonce'] ) ? sanitize_key( wp_unslash( $_GET['csbch_nonce'] ) ) : '';

		if ( ! wp_verify_nonce( $nonce, self::ACTION . '_done' ) || empty( $_GET['csbch_duplicated'] ) ) {
			return;
		}

		$new_id = absint( wp_unslash( $_GET['csbch_duplicated'] ) );

		if ( ! $new_id || ! current_user_can( 'edit_post', $new_id ) ) {
			return;
		}

		printf(
			'<div class="notice notice-success is-dismissible"><p>%s <a href="%s">%s</a></p></div>',
			esc_html__( 'Code snippet duplicated as a draft.', 'code-snippets-block' ),
			esc_url( get_edit_post_link( $new_id ) ),
			esc_html__( 'Edit the copy', 'code-snippets-block' )
		);
	}
}
