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
		$columns['shortcode'] = __( 'ShortCode', 'code-snippets-block' );
		$columns['date']      = __( 'Date', 'code-snippets-block' );
		return $columns;
	}

	function manageCustomColumns( $column_name, $post_id ) {
		if ( 'shortcode' === $column_name ) {
			echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr( $post_id ) . '">
					<input value="[csb_code id=' . esc_attr( $post_id ) . ']" onclick="copyBPlAdminShortcode(\'' . esc_attr( $post_id ) . '\')" readonly>
					<span class="tooltip">' . esc_html__( 'Copy To Clipboard', 'code-snippets-block' ) . '</span>
				  </div>';
		}
	}
}
