<?php
if ( ! defined( 'ABSPATH' ) ) exit;

// Code is always text; anything else counts as empty.
$csbch_code = isset( $attributes['code'] ) && is_string( $attributes['code'] ) ? $attributes['code'] : '';
// In a post of an Author or Contributor, WordPress stored "<" as "&lt;": show what was typed.
$csbch_code = \CSBCH\SavedCode::get( $csbch_code );

// On a site that used the block before 1.1.11 the old names stay next to the new ones, for custom CSS.
$csbch_legacy = \CSBCH\Settings::legacy_classes();
$csbch_id     = wp_unique_id( $csbch_legacy ? 'bhcCodeHighlight-' : 'csbch-code-' );

// Everything except the (potentially large) code string is exposed to the
// frontend view script via data-attributes; the code itself rides in the <pre>.
$csbch_attributes = $attributes;
unset( $csbch_attributes['code'] );

// The output text is formatted text (bold, links …), so it is printed below as filtered HTML and
// never as a data attribute: a browser decodes entities in an attribute, which turned a typed
// "&lt;img onerror=…&gt;" back into a real tag after wp_kses_post() had already passed it.
$csbch_output = isset( $csbch_attributes['outputText'] ) ? (string) $csbch_attributes['outputText'] : '';
unset( $csbch_attributes['outputText'] );

// Both values are printed as JSON in which < > & ' " and [ ] inside a text are \uXXXX escapes. So
// nothing in them is markup, no HTML entity is decoded (a typed "&lt;" stays "&lt;"), and WordPress
// does not run a [shortcode] that is part of the code. JSON.parse() gives back exactly what was typed.
$csbch_flags = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT;

// One JSON text, so every bracket in it belongs to the code.
$csbch_code_json = str_replace( [ '[', ']' ], [ '\\u005B', '\\u005D' ], (string) wp_json_encode( $csbch_code, $csbch_flags ) );

// Here brackets are also JSON lists: only those inside a text are escaped.
$csbch_data = (string) wp_json_encode( $csbch_attributes, $csbch_flags );
$csbch_data = (string) preg_replace_callback(
	'/"(?:[^"\\\\]|\\\\.)*+"/',
	static function ( $csbch_text ) {
		return str_replace( [ '[', ']' ], [ '\\u005B', '\\u005D' ], $csbch_text[0] );
	},
	$csbch_data
);
?>
<div
    <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- already escaped by core. ?>
    id="<?php echo esc_attr( $csbch_id ); ?>"
    data-attributes='<?php echo esc_attr( $csbch_data ); ?>'
>
    <pre class="<?php echo esc_attr( $csbch_legacy ? 'csbch-code-data bchCodeData' : 'csbch-code-data' ); ?>" style="display:none;"><?php echo $csbch_code_json; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON text without < > & ' and with every inner quote escaped, see above. esc_html() would keep typed entities, which the browser then decodes. ?></pre>
<?php if ( ! empty( $csbch_attributes['outputOption'] ) ) : // <pre> keeps wptexturize() away from the text, <template> keeps it inert until the view script prints it. ?>
    <pre class="csbchOutputData" style="display:none;"><template><?php echo wp_kses_post( $csbch_output ); ?></template></pre>
<?php endif; ?>
</div>
