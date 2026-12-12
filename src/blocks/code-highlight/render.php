<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$csbch_code = isset( $attributes['code'] ) ? $attributes['code'] : '';

$csbch_id = wp_unique_id( 'bhcCodeHighlight-' );

// Everything except the (potentially large) code string is exposed to the
// frontend view script via data-attributes; the code itself rides in the <pre>.
$csbch_attributes = $attributes;
unset( $csbch_attributes['code'] );

// The output text is formatted text (bold, links …) that the view script prints as HTML,
// so it is filtered here on every page view, also for snippets saved by older versions.
if ( isset( $csbch_attributes['outputText'] ) ) {
	$csbch_attributes['outputText'] = wp_kses_post( (string) $csbch_attributes['outputText'] );
}
?>
<div
    <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- already escaped by core. ?>
    id="<?php echo esc_attr( $csbch_id ); ?>"
    data-attributes='<?php echo esc_attr( wp_json_encode( $csbch_attributes ) ); ?>'
>
    <pre class="bchCodeData" style="display:none;"><?php echo esc_html( wp_json_encode( $csbch_code ) ); ?></pre>
</div>
