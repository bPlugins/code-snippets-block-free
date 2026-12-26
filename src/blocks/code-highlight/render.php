<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$csbch_code = isset( $attributes['code'] ) ? $attributes['code'] : '';

$csbch_id = wp_unique_id( 'bhcCodeHighlight-' );

// Everything except the (potentially large) code string is exposed to the
// frontend view script via data-attributes; the code itself rides in the <pre>.
$csbch_attributes = $attributes;
unset( $csbch_attributes['code'] );

// The output text is formatted text (bold, links …), so it is printed below as filtered HTML and
// never as a data attribute: a browser decodes entities in an attribute, which turned a typed
// "&lt;img onerror=…&gt;" back into a real tag after wp_kses_post() had already passed it.
$csbch_output = isset( $csbch_attributes['outputText'] ) ? (string) $csbch_attributes['outputText'] : '';
unset( $csbch_attributes['outputText'] );
?>
<div
    <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- already escaped by core. ?>
    id="<?php echo esc_attr( $csbch_id ); ?>"
    data-attributes='<?php echo esc_attr( wp_json_encode( $csbch_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'
>
    <pre class="bchCodeData" style="display:none;"><?php echo esc_html( wp_json_encode( $csbch_code ) ); ?></pre>
<?php if ( ! empty( $csbch_attributes['outputOption'] ) ) : // <pre> keeps wptexturize() away from the text, <template> keeps it inert until the view script prints it. ?>
    <pre class="csbchOutputData" style="display:none;"><template><?php echo wp_kses_post( $csbch_output ); ?></template></pre>
<?php endif; ?>
</div>
