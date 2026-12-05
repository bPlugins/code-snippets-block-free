<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Init {
	function __construct() {
		add_action( 'init', [ $this, 'onInit' ] );
	}

	function onInit() {
		$this->register_all_blocks();

		register_post_type(
			'bch_block',
			array(
				'label'  => 'Code Snippets',
				'labels' => [
					'add_new'        => 'Add New', // Global page
					'add_new_item'   => 'Add New Code Snippets', // When click on new post
					'edit_item'      => 'Edit Code Snippets',
					'not_found'      => 'There is no Code Snippets please add one',
					'item_published' => 'Code Snippets Published',
					'item_updated'   => 'Code Snippets Updated',
				],
				'public'        => false,
				'show_ui'       => true,
				'show_in_rest'  => true,
				'menu_icon'     => 'dashicons-media-code',
				'template'      => [ [ 'bch/code-highlight' ] ],
				'template_lock' => 'all',
			)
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
