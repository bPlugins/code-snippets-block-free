<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class CustomColumn {
	function __construct() {
		add_filter( 'manage_bch_block_posts_columns', [ $this, 'manageColumns' ] );
		add_action( 'manage_bch_block_posts_custom_column', [ $this, 'manageCustomColumns' ], 10, 2 );
	}

	function manageColumns( $columns ) {
		unset( $columns['date'] );
		$columns['shortcode'] = 'ShortCode';
		$columns['date']      = 'Date';
		return $columns;
	}

	function manageCustomColumns( $column_name, $post_id ) {
		if ( $column_name == 'shortcode' ) {
			echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr( $post_id ) . '">
					<input value="[csb_code id=' . esc_attr( $post_id ) . ']" onclick="copyBPlAdminShortcode(\'' . esc_attr( $post_id ) . '\')" readonly>
					<span class="tooltip">Copy To Clipboard</span>
				  </div>';
		}
	}
}
