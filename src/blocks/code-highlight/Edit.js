import { useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { RichText, useBlockProps } from '@wordpress/block-editor';

// Settings Components
import { tabController } from '../../../../bpl-tools/utils/functions';
import { useRegistry, withSelect } from '@wordpress/data';
import Settings from './Settings';
import Style from './Style';

import MainArea from './MainArea';
import { cls } from './utils/classes';
import FrontShortCode from '../../shortcode/FrontendShortCode';

// The code a new block starts with.
const SAMPLE_CODE = `<!DOCTYPE html>
<html>
<body>
  <script>
    console.log("Hello World!");
  </script>
</body>
</html>`;

const Edit = ( props ) => {
	const {
		attributes,
		setAttributes,
		device,
		clientId,
		isSelected,
		postType,
		postId,
	} = props;
	const { code } = attributes;
	const registry = useRegistry();

	// Only a new block starts with the sample code and its header: one that was just added, or the one
	// in a new code snippet. A saved block without code stays as it is, so opening its post does not mark
	// the post as changed, and the code field can be emptied.
	useEffect( () => {
		const { wasBlockJustInserted } = registry.select( 'core/block-editor' );
		const isNew =
			wasBlockJustInserted( clientId ) ||
			wasBlockJustInserted( clientId, 'inserter_menu' ) ||
			registry.select( 'core/editor' )?.isEditedPostNew?.();

		if ( isNew && ! code ) {
			setAttributes( { code: SAMPLE_CODE, headerPart: true } );
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps -- only when the block appears.
	}, [] );

	// Nothing writes the cId attribute any more: a new value on every load marked each post as
	// changed. It stays declared in block.json, because saved blocks contain it.
	useEffect( () => tabController(), [ isSelected ] );
	const id = `csbch-code-${ clientId }`;

	return (
		<>
			<Settings
				attributes={ attributes }
				device={ device }
				setAttributes={ setAttributes }
			/>

			<div { ...useBlockProps() } id={ id }>
				<Style attributes={ attributes } id={ id } />

				<div>
					{ postType === 'bch_block' && (
						<FrontShortCode
							shortCode={ `[csb_code id=${ postId }]` }
						/>
					) }
					<div className={ cls( 'csbch-code', 'bhcCodeHighlight' ) }>
						<MainArea
							attributes={ attributes }
							setAttributes={ setAttributes }
							codeContent={ code }
						/>
					</div>
					{ attributes?.outputOption && (
						<div className={ cls( 'csbch-output', 'csb-output' ) }>
							<h4
								className={ cls(
									'csbch-output-title',
									'csb-output-title'
								) }
							>
								{ __( 'Output :', 'code-snippets-block' ) }
							</h4>
							<div
								className={ cls(
									'csbch-output-box',
									'output-content'
								) }
							>
								<RichText
									tagName="div"
									className={ cls(
										'csbch-output-content',
										'csb-output-content'
									) }
									value={ attributes.outputText }
									onChange={ ( value ) =>
										setAttributes( { outputText: value } )
									}
								/>
							</div>
						</div>
					) }
				</div>
			</div>
		</>
	);
};
export default withSelect( ( select ) => {
	const editorSelect = select( 'core/editor' );
	return {
		device:
			editorSelect && editorSelect.getDeviceType
				? editorSelect.getDeviceType()?.toLowerCase()
				: 'desktop',
		postType:
			editorSelect && editorSelect.getCurrentPostType
				? editorSelect.getCurrentPostType()
				: '',
		postId:
			editorSelect && editorSelect.getCurrentPostId
				? editorSelect.getCurrentPostId()
				: 0,
	};
} )( Edit );
