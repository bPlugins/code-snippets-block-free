<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class BlockCategory {
	public function __construct() {
		add_filter( 'block_categories_all', [ $this, 'register_category' ], 9 );
	}

	/**
	 * Register the "Code" block category that all of this plugin's blocks use.
	 */
	public function register_category( $categories ) {
		foreach ( $categories as $category ) {
			if ( isset( $category['slug'] ) && 'code' === $category['slug'] ) {
				return $categories;
			}
		}

		return array_merge(
			[ [
				'slug'  => 'code',
				'title' => __( 'Code', 'code-snippets-block' ),
				'icon'  => null,
			] ],
			$categories
		);
	}
}
