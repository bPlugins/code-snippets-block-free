<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Init {
	function __construct() {
		add_action( 'init', [ $this, 'onInit' ] );
		add_filter( 'rest_request_before_callbacks', [ $this, 'protect_rest' ], 10, 3 );
	}

	function onInit() {
		$this->register_all_blocks();

		// Stored names, kept on purpose: the post type bch_block (every saved snippet), the block
		// bch/code-highlight (saved in post content) and the [csb_code] shortcode (in posts and
		// templates). Renaming any of them would break existing snippets, posts and shortcodes.
		// New public names use the csbch prefix.
		register_post_type(
			'bch_block',
			array(
				'label'  => __( 'Code Snippets', 'code-snippets-block' ),
				'labels' => [
					'add_new'        => __( 'Add New', 'code-snippets-block' ), // Global page
					'add_new_item'   => __( 'Add New Code Snippets', 'code-snippets-block' ), // When click on new post
					'edit_item'      => __( 'Edit Code Snippets', 'code-snippets-block' ),
					'not_found'      => __( 'There is no Code Snippets please add one', 'code-snippets-block' ),
					'item_published' => __( 'Code Snippets Published', 'code-snippets-block' ),
					'item_updated'   => __( 'Code Snippets Updated', 'code-snippets-block' ),
				],
				'public'        => false,
				// Snippets have no page of their own, so no permalink rules either.
				'rewrite'       => false,
				'show_ui'       => true,
				'show_in_rest'  => true,
				'menu_icon'     => 'dashicons-media-code',
				// A new snippet starts with the Code block. Other blocks may be added too
				// (no template_lock); the [csb_code] shortcode renders every block.
				'template'      => [ [ 'bch/code-highlight' ] ],
			)
		);
	}

	/**
	 * Snippets in the REST API (/wp/v2/bch_block) are for the block editor, so only for users who can
	 * edit posts. Before, everyone could list all published snippets there, also ones that are on no
	 * page. Blocks and the [csb_code] shortcode are printed by PHP and do not use this route.
	 *
	 * A site that reads snippets from outside (a headless front end, an app) can open it again:
	 * add_filter( 'csbch_public_rest', '__return_true' );
	 *
	 * @param mixed            $response Result so far, or an error.
	 * @param array            $handler  Route handler.
	 * @param \WP_REST_Request $request  Request.
	 * @return mixed
	 */
	function protect_rest( $response, $handler, $request ) {
		if ( is_wp_error( $response ) || ! preg_match( '#^/wp/v2/bch_block(/|$)#i', $request->get_route() ) ) {
			return $response;
		}

		if ( current_user_can( 'edit_posts' ) || apply_filters( 'csbch_public_rest', false ) ) {
			return $response;
		}

		return new \WP_Error(
			'rest_forbidden',
			__( 'Sorry, you are not allowed to do that.', 'code-snippets-block' ),
			[ 'status' => rest_authorization_required_code() ]
		);
	}

	/**
	 * Register every block found in build/blocks/ (each folder holds a block.json).
	 */
	function register_all_blocks() {
		$all_blocks = glob( CSBCH_DIR_PATH . 'build/blocks/*', GLOB_ONLYDIR );

		if ( empty( $all_blocks ) ) {
			return;
		}

		foreach ( $all_blocks as $block_path ) {
			if ( file_exists( $block_path . '/block.json' ) ) {
				register_block_type( $block_path );
			}
		}
	}
}
