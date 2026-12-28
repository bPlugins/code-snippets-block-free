<?php
/**
 * The code of a block, as its author typed it.
 *
 * When an Author or a Contributor saves a post (on a multisite network: everyone but a Super Admin),
 * WordPress filters it (KSES) and stores "<", ">" and "&" in the code as "&lt;", "&gt;" and "&amp;".
 *
 * Existing users: up to 1.1.10 every entity was decoded on the page, so readers saw "a < b" in those
 * snippets. 1.1.11 prints code exactly as it is stored, which is right for an Administrator who typed
 * "&lt;", but would show "a &lt; b" in the filtered ones. So those three, and only in code that WordPress
 * filtered, are turned back when the page is printed. Saved posts are not changed.
 *
 * The result is not markup: render.php prints it as JSON text in which < > & are escaped.
 *
 * @package CodeSnippetsBlock
 */

namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class SavedCode {

	/** Marks a copy (Duplicate) of a filtered snippet: its new author may be an Administrator. */
	const META = '_csbch_filtered';

	/** IDs of snippets and synced patterns printed in this request; their code is not in the current post. */
	private static $sources = [];

	function __construct() {
		add_filter( 'render_block_data', [ $this, 'remember_pattern' ] );
	}

	/**
	 * A synced pattern is a post of its own.
	 *
	 * @param array $block Parsed block.
	 * @return array The same block.
	 */
	function remember_pattern( $block ) {
		if ( isset( $block['blockName'], $block['attrs']['ref'] ) && 'core/block' === $block['blockName'] ) {
			self::remember( $block['attrs']['ref'] );
		}
		return $block;
	}

	/**
	 * @param int $post_id Post whose blocks are printed next.
	 * @return void
	 */
	public static function remember( $post_id ) {
		self::$sources[ absint( $post_id ) ] = true;
	}

	/**
	 * @param string $code Saved code.
	 * @return string Code to show.
	 */
	public static function get( $code ) {
		// Filtered code always has at least one of these, and filtering it again changes nothing.
		if ( ! preg_match( '/&(?:lt|gt|amp);/', $code ) || wp_kses( $code, 'post' ) !== $code ) {
			return $code;
		}

		$filtered = false;
		$saved    = substr( serialize_block_attributes( [ 'code' => $code ] ), 1, -1 );
		foreach ( array_merge( [ get_post() ], array_map( 'get_post', array_keys( self::$sources ) ) ) as $post ) {
			if ( $post && false !== strpos( $post->post_content, $saved ) && self::is_filtered( $post ) ) {
				$filtered = true;
				break;
			}
		}

		/**
		 * Whether "&lt;", "&gt;" and "&amp;" in this code are shown as "<", ">" and "&". For example for
		 * snippets of an Author who is an Editor now: add_filter( 'csbch_decode_saved_code', '__return_true' );
		 *
		 * @param bool   $filtered WordPress filtered the code when it was saved.
		 * @param string $code     Saved code.
		 */
		if ( ! apply_filters( 'csbch_decode_saved_code', $filtered, $code ) ) {
			return $code;
		}

		// "&amp;" last: "&amp;lt;" is a typed "&lt;".
		return str_replace( [ '&lt;', '&gt;', '&amp;' ], [ '<', '>', '&' ], $code );
	}

	/**
	 * Whether WordPress filters what the author of this post saves.
	 *
	 * @param \WP_Post $post Post.
	 * @return bool
	 */
	public static function is_filtered( $post ) {
		return get_post_meta( $post->ID, self::META, true ) || ! user_can( (int) $post->post_author, 'unfiltered_html' );
	}
}
