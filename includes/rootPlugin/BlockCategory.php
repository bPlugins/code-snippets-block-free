<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class BlockCategory {
	const SLUG = 'csbch-code';

	public function __construct() {
		add_filter( 'block_categories_all', [ $this, 'register_category' ], 9 );
	}

	/**
	 * Register this plugin's own block category, "Code Snippets".
	 */
	public function register_category( $categories ) {
		foreach ( $categories as $category ) {
			if ( isset( $category['slug'] ) && self::SLUG === $category['slug'] ) {
				return $categories;
			}
		}

		// Last in the list, so the inserter keeps WordPress's own categories first.
		$categories[] = [
			'slug'  => self::SLUG,
			'title' => __( 'Code Snippets', 'code-snippets-block' ),
			'icon'  => null,
		];

		return $categories;
	}
}
